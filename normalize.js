export function normalize(input) {
  if (!input) {
    return "";
  }
  let result = input;
  result = result.trim();
  result = result.replace(/\s+/g, " ");
  // Capitalizes the Input
  result = result
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(" ");
  
  return result;
}
