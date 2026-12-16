/**
 * Copyright reelyActive 2026
 * We believe in an open Internet of Things
 */


// DOM elements
let connectIcon = document.querySelector('#connectIcon');
let demoalert = document.querySelector('#demoalert');
let statsDisplay = document.querySelector('#statsDisplay');
let owlCount =  document.querySelector('#owlCount');
let deviceCount =  document.querySelector('#deviceCount');
let raddecRate = document.querySelector('#raddecRate');

// Assume Pareto Anywhere is running on localhost with default settings
let baseUrl = 'http://localhost:3001';

// Handle beaver events
beaver.on('connect', handleConnect);
beaver.on('stats', handleStats);
beaver.on('dynamb', handleDynamb);
beaver.on('error', handleError);
beaver.on('disconnect', handleDisconnect);

// Connect to socket.io
beaver.stream(baseUrl, { io: io });


// Handle stream connection
function handleConnect() {
  statsDisplay.hidden = false;
  demoalert.hidden = true;
  connectIcon.replaceChildren(createElement('i', 'fas fa-cloud text-success'));
}

// Handle stream disconnection
function handleDisconnect() {
  statsDisplay.hidden = true;
  connectIcon.replaceChildren(createElement('i', 'fas fa-cloud text-warning'));
}

// Handle error
function handleError(error) {
  connectIcon.replaceChildren(createElement('i', 'fas fa-cloud text-danger'));
  demoalert.hidden = false;
}

// Handle stats
function handleStats(stats) {
  deviceCount.textContent = stats.numberOfDevices;
  raddecRate.textContent = stats.eventsPerSecond.raddec.toFixed(1);
}

// Handle dynamb
function handleDynamb(dynamb) {
  if(Number.isInteger(dynamb.count)) {
    owlCount.textContent = dynamb.count;
  }
}


// Create an element as specified
function createElement(elementName, classNames, content) {
  let element = document.createElement(elementName);

  if(classNames) {
    element.setAttribute('class', classNames);
  }

  if((content instanceof Element) || (content instanceof DocumentFragment)) {
    element.appendChild(content);
  }
  else if(Array.isArray(content)) {
    content.forEach((item) => {
      if((item instanceof Element) || (item instanceof DocumentFragment)) {
        element.appendChild(item);
      }
      else {
        element.appendChild(document.createTextNode(item));
      }
    });
  }
  else if(content) {
    element.appendChild(document.createTextNode(content));
  }

  return element;
}
