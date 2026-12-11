const pickups = {
  shield: {
    title: 'Shield',
    description: 'Press the blue button to protect your car when a rival is about to strike.'
  },
  fireball: {
    title: 'Fireball',
    description: 'Lock onto a rival, then press the orange button to send a fireball across the arena.'
  },
  lightning: {
    title: 'Lightning',
    description: 'Press the yellow button to send a lightning strike at a rival when you see an opening.'
  }
};

const buttons = document.querySelectorAll('[data-pickup]');
const readout = document.querySelector('.readout');
const title = document.getElementById('pickup-title');
const description = document.getElementById('pickup-description');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const selection = button.dataset.pickup;
    const pickup = pickups[selection];

    buttons.forEach(control => {
      control.setAttribute('aria-pressed', String(control === button));
    });
    readout.dataset.active = selection;
    title.textContent = pickup.title;
    description.textContent = pickup.description;
  });
});
