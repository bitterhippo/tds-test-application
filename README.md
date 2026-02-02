# TDS Currency Converter

Due to time constraints the application is functional, but only if a narrow happy path is followed. 

Please used the Dropdown selectors to select whatever currency you would like to compare and then use the second input for a value. After you submit the API will the currencies which are kept
for 1 minute. The converserion will be done automatically displayed in the UI. 

The current UI has interactable elements that really should be display only and the text confirming the values doesn't consider all the possible states of user input. This and correcting two types are limitations to the current implementation.

## Installation

Clone the repository:

```bash
git clone https://github.com/bitterhippo/tds-test-application.git
cd tds-test-application
Install dependencies:

npm install
Set up the environment variable by creating a .env file in the root of the project:

You will need to create a .env.local file with the following text:
VITE_CURRENCY_BEACON_API_KEY=your_api_key_here

Keys can be obtained from the developer portal here: https://currencybeacon.com/api-documentation#authentication


Run the app:

npm run dev
Open http://localhost:5173 in your browser.
