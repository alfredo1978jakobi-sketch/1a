import { db } from './src/server/db';
import { invites } from './src/server/db/schema';

async function main() {
  try {
    const allInvites = await db.select().from(invites);
    console.log('INVITE_CODES_START');
    console.log(JSON.stringify(allInvites, null, 2));
    console.log('INVITE_CODES_END');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

main();
