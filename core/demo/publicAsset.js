export function publicAsset(src) {
  return (process.env.NEXT_PUBLIC_BASE_PATH || "") + src;
}
