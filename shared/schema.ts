import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Discord Profile Types
export interface DiscordUser {
  id: string;
  username: string;
  discriminator: string;
  avatar: string | null;
  banner: string | null;
  accentColor: number | null;
  publicFlags: number;
}

export interface DiscordActivity {
  name: string;
  type: number; // 0: Playing, 1: Streaming, 2: Listening, 3: Watching, 4: Custom, 5: Competing
  state?: string;
  details?: string;
  applicationId?: string;
  emoji?: {
    name?: string;
    id?: string;
    animated?: boolean;
  };
  assets?: {
    largeImage?: string;
    largeText?: string;
    smallImage?: string;
    smallText?: string;
  };
}

export interface DiscordPresence {
  status: 'online' | 'idle' | 'dnd' | 'offline';
  activities: DiscordActivity[];
  clientStatus?: {
    desktop?: string;
    mobile?: string;
    web?: string;
  };
}

export interface DiscordBadge {
  id: string;
  description: string;
  icon: string;
  link?: string;
}

export interface DiscordProfile {
  user: DiscordUser;
  presence?: DiscordPresence;
  badges: DiscordBadge[];
}
