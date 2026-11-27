import "dotenv/config";

const ownerPhone = process.env.OWNER_PHONE;
if (!ownerPhone) {
  console.error("OWNER_PHONE is required to seed the first owner.");
  process.exit(1);
}
console.log(`Owner bootstrap target configured: ${ownerPhone}`);
console.log("Database user provisioning will be enabled with the authentication milestone.");
