import { db } from './src/server/db';
import { invites } from './src/server/db/schema';
import { eq } from 'drizzle-orm';

async function main() {
  try {
    const existing = await db.select().from(invites).limit(1);
    if (existing.length === 0) {
      console.log("No invites found, creating a default one...");
      await db.insert(invites).values({
        code: 'ALPHA-TEST-2024',
        createdBy: 'system',
        used: false
      });
      console.log("Created: ALPHA-TEST-2024");
    } else {
      console.log("Current invite codes:");
      existing.forEach(i => console.log(`- ${i.code} (${i.used ? 'used' : 'available'})`));
    }
    process.exit(0);
  } catch (err) {
    console.error("Database connection error. make sure Postgres is running!");
    console.error(err);
    process.exit(1);
  }
}

main();
