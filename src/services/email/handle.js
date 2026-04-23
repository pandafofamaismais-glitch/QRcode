import { generateRandomEmail } from "./create.js";

export async function handleEmail() {
  const email = generateRandomEmail();
  console.log("📧 Email gerado:", email);
}