import type { NextAuthConfig } from 'next-auth';
import postgres from 'postgres';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });
 
export const authConfig = {
  pages: {
    signIn: '/login',
  },
  callbacks: {
    async signIn({ user, account }) {
      // Handle GitHub OAuth
      if (account?.provider === 'github' && user.email && user.id && user.name) {
        try {
          // Check if user exists in database
          const existingUser = await sql`
            SELECT id FROM users WHERE email = ${user.email}
          `;
          
          if (existingUser.length === 0) {
            // Create user if doesn't exist
            await sql`
              INSERT INTO users (id, name, email, password)
              VALUES (${user.id}, ${user.name}, ${user.email}, '')
            `;
          }
          return true;
        } catch (error) {
          console.error('Error handling GitHub signin:', error);
          return false;
        }
      }
      return true;
    },
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnDashboard = nextUrl.pathname.startsWith('/dashboard');
      if (isOnDashboard) {
        if (isLoggedIn) return true;
        return false; // Redirect unauthenticated users to login page
      } else if (isLoggedIn) {
        return Response.redirect(new URL('/dashboard', nextUrl));
      }
      return true;
    },
  },
  providers: [], // Add providers with an empty array for now
} satisfies NextAuthConfig;