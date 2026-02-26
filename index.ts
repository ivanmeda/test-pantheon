const pantheon = {
  zeus: "⚡ Supreme Orchestrator",
  oracle: "📜 The All-Seeing Planner",
  iris: "🎨 The Rainbow Architect",
  vulcan: "⚒️ The Divine Forgemaster",
  argus: "🛡️ The Hundred-Eyed Guardian",
};

console.log("The Pantheon stands ready:");
Object.entries(pantheon).forEach(([god, title]) => {
  console.log(`  ${title}`);
});
