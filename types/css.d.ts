// Global stylesheets are not typed modules; this makes the side-effect import in
// app/layout.tsx valid for the type checker. Next handles the actual CSS bundling.
declare module '*.css'
