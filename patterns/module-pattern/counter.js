// Module Pattern Implementation
const CounterModule = (function () {
  // Private variables and methods
  let count = 0;

  // Private method - cannot be accessed from outside
  function updateDisplay() {
    const display = document.getElementById('counter-display');
    if (display) {
      display.textContent = count;
    }
  }

  function logAction(action) {
    console.log(`Counter ${action}: ${count}`);
  }

  // Public API - returned object contains only public methods
  return {
    // Public method to increment counter
    increment: function () {
      count++;
      updateDisplay();
      logAction('incremented');
    },

    // Public method to decrement counter
    decrement: function () {
      count--;
      updateDisplay();
      logAction('decremented');
    },

    // Public method to reset counter
    reset: function () {
      count = 0;
      updateDisplay();
      logAction('reset');
    },

    // Public method to get current value
    getValue: function () {
      return count;
    },

    // Public method to set a specific value
    setValue: function (newValue) {
      if (typeof newValue === 'number') {
        count = newValue;
        updateDisplay();
        logAction(`set to ${newValue}`);
      }
    },
  };
})();

// DOM Event Listeners
document.addEventListener('DOMContentLoaded', function () {
  const incrementBtn = document.getElementById('increment-btn');
  const decrementBtn = document.getElementById('decrement-btn');
  const resetBtn = document.getElementById('reset-btn');
  const getValueBtn = document.getElementById('get-value-btn');
  const output = document.getElementById('output');

  // Bind events to public methods
  incrementBtn.addEventListener('click', CounterModule.increment);
  decrementBtn.addEventListener('click', CounterModule.decrement);
  resetBtn.addEventListener('click', CounterModule.reset);

  getValueBtn.addEventListener('click', function () {
    const value = CounterModule.getValue();
    output.textContent = `Current value: ${value}`;
    setTimeout(() => {
      output.textContent = '';
    }, 2000);
  });

  // Initialize display
  CounterModule.setValue(0);
});

// Example of trying to access private variables (this will fail)
// console.log(CounterModule.count); // undefined
// console.log(CounterModule.updateDisplay); // undefined

// Only public methods are accessible
console.log('Available methods:', Object.keys(CounterModule));
