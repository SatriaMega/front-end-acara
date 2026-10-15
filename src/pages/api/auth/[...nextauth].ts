import environment from "@/config/environment";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { JWTExtended, SessionExtended, UserExtended } from "@/types/Auth";
import authServices from "@/services/auth.service";

export default NextAuth({
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 24,
  },
  secret: environment.AUTH_SECRET,
  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "credentials",
      credentials: {
        identifier: { label: "identifier", type: "text" },
        password: { label: "password", type: "password" },
      },
      async authorize(
        credentials: Record<"identifier" | "password", string> | undefined,
      ): Promise<UserExtended | null> {
        const { identifier, password } = credentials as {
          identifier: string;
          password: string;
        };

        const result = await authServices.login({
          identifier,
          password,
        });

        const accessToken = result.data.data;

        const me = await authServices.getProfileWithToken(accessToken);

        const user = me.data.data;
        if (
          accessToken &&
          result.status === 200 &&
          user._id &&
          me.status === 200
        ) {
          user.accessToken = accessToken;
          return user;
        } else {
          return null;
        }
      },
    }),
  ],
  callbacks: {
    // Biarkan NextAuth yang mengurus tipe argumennya
    async jwt({ token, user }) {
      if (user) {
        (token as JWTExtended).user = user as UserExtended;
      }
      return token;
    },
    async session({ session, token }) {
      const extendedToken = token as JWTExtended;
      const extendedSession = session as SessionExtended;

      if (extendedToken.user) {
        extendedSession.user = extendedToken.user;
        extendedSession.accessToken = extendedToken.user.accessToken; // Diperbaiki: accessToken (double s)
      }

      return extendedSession;
    },
  },
});
