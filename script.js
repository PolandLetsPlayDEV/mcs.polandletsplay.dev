const platformGuides = {
  windows: {
    note: 'Instructions for Minecraft for Windows (Bedrock Edition).',
    steps: [
      ['Open Minecraft', 'Launch Minecraft for Windows (Bedrock Edition) and sign in to your Microsoft account.'],
      ['Open the Servers tab', 'From the main menu, select <strong>Play</strong>, then open the <strong>Servers</strong> tab.'],
      ['Add a server', 'Choose <strong>Add Server</strong>. Enter a name, the server address, and the port shown above.'],
      ['Join the world', 'Save the server entry, select it from your list, and choose <strong>Join Server</strong>.']
    ]
  },
  mobile: {
    note: 'Instructions for Minecraft on Android and iOS (Bedrock Edition).',
    steps: [
      ['Open Minecraft', 'Launch Minecraft on your Android or iOS device and sign in.'],
      ['Go to Play → Servers', 'Tap <strong>Play</strong> and select the <strong>Servers</strong> tab.'],
      ['Add an external server', 'Scroll to the bottom of the server list and tap <strong>Add Server</strong>.'],
      ['Connect and play', 'Enter the server address and port shown above, save the entry, and tap the server to join.']
    ]
  },
  console: {
    note: 'Console support for custom external servers varies by platform.',
    steps: [
      ['Open Minecraft', 'Start Minecraft Bedrock on your console.'],
      ['Check the Servers tab', 'Select <strong>Play</strong> and look for the <strong>Servers</strong> tab.'],
      ['Check available options', 'Some console versions do not provide an Add Server option for custom addresses.'],
      ['Use supported multiplayer options', 'Follow the multiplayer options officially provided by your console and Minecraft version.']
    ]
  }
};

const instructions = document.getElementById('instructions');
const platformNote = document.getElementById('platform-note');

document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((item) => {
      const selected = item === tab;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-selected', String(selected));
    });

    const guide = platformGuides[tab.dataset.platform];
    instructions.innerHTML = guide.steps.map((step, index) => `
      <article class="step">
        <span class="step-number">${String(index + 1).padStart(2, '0')}</span>
        <div><h3>${step[0]}</h3><p>${step[1]}</p></div>
      </article>
    `).join('');
    platformNote.textContent = guide.note;
  });
});

let toastTimer;
document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', async () => {
    const value = button.dataset.copy;
    const toast = document.getElementById('toast');
    try {
      await navigator.clipboard.writeText(value);
      toast.textContent = `Copied: ${value}`;
    } catch (error) {
      toast.textContent = `Copy unavailable. Please copy manually: ${value}`;
    }
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2200);
  });
});
