import { sql } from "drizzle-orm";
import {
  boolean,
  index,
  pgTableCreator,
  serial,
  timestamp,
  varchar,
  numeric,
  text
} from "drizzle-orm/pg-core";

export const createTable = pgTableCreator((name) => `chem-shop_${name}`);

// PRODUCTS
export const products = createTable("product", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 256 }).notNull(),
  description: text("description"),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  stock: serial("stock").notNull(),
  imageUrl: varchar("image_url", { length: 1024 }),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updated_at"),
});

// ORDERS
export const orders = createTable("order", {
  id: varchar("id", { length: 256 }).primaryKey(), // Generated internal ID or OxaPay trackId
  userId: varchar("user_id", { length: 256 }).notNull(), // Session ID or User ID
  customerName: varchar("customer_name", { length: 512 }),
  customerEmail: varchar("customer_email", { length: 512 }),
  totalAmount: numeric("total_amount", { precision: 10, scale: 2 }).notNull(),
  status: varchar("status", { length: 50 }).default("pending").notNull(), // pending, paid, processing, shipped, delivered, cancelled
  shippingAddress: text("shipping_address"),
  trackingNumber: varchar("tracking_number", { length: 256 }),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updated_at"),
});

// ORDER ITEMS (Mapping products to orders)
export const orderItems = createTable("order_item", {
  id: serial("id").primaryKey(),
  orderId: varchar("order_id", { length: 256 }).notNull(),
  productId: serial("product_id").notNull(),
  productName: varchar("product_name", { length: 256 }).notNull(),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  quantity: serial("quantity").notNull(),
});

// SUPPORT TICKETS
export const tickets = createTable("ticket", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 256 }).notNull(),
  subject: varchar("subject", { length: 512 }).notNull(),
  message: text("message").notNull(),
  status: varchar("status", { length: 50 }).default("open").notNull(), // open, in-progress, resolved, closed
  priority: varchar("priority", { length: 50 }).default("normal").notNull(), // low, normal, high, urgent
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updated_at"),
});

// INVITES
export const invites = createTable(
  "invite",
  {
    id: serial("id").primaryKey(),
    code: varchar("code", { length: 256 }).notNull().unique(),
    used: boolean("used").default(false).notNull(),
    createdBy: varchar("created_by", { length: 256 }),
    usedBy: varchar("used_by", { length: 256 }),
    createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  },
  (invite) => ({
    codeIndex: index("code_idx").on(invite.code),
  })
);
