## Technologies Used

* **HTML5:** Structure of the web page.

* **CSS (Tailwind CSS CDN):** Styling and responsive design.

* **JavaScript (ES Modules):** Application logic and interactivity.

* **Jest:** A delightful JavaScript Testing Framework for **Unit Testing**.

* **Cypress:** Fast, easy, and reliable testing for anything that runs in a browser for **Integration Testing**.

* **`http-server` (via `npx`):** A simple command-line HTTP server for serving static files during development and testing.

* **Babel:** JavaScript compiler used by Jest to handle modern JS features and ES Modules.

## Setup

To set up the project locally, follow these steps:

1.  **Clone the repository** (or create the files/folders as outlined above).

2.  **Navigate to the project root directory** in your terminal:

    ```
    cd talk/
    
    ```

3.  **Install Node.js and npm/yarn** if you haven't already.

4.  **Install project dependencies:**

    ```
    npm install
    
    ```

    This will install Jest, Cypress, Babel, and their necessary plugins.

5.  **Ensure `public/` directory contains all client-side JS:**
    Verify that `app.js` and `calculator.js` are directly inside the `public/` directory, alongside `index.html`. This is crucial for the `http-server` and browser module imports to work correctly.

## How to Run

### 1. Run the Web Application Locally

To view and interact with the calculator in your browser:

* **Start a local web server:** In your terminal, from the project root:

    ```
    npx http-server public -p 8000
    
    ```

    Keep this terminal window open.

* **Open your browser:** Navigate to `http://localhost:8000/index.html`

### 2. Run Unit Tests (Jest)

Unit tests verify the `calculator.js` module in isolation.

* In a **separate** terminal window (from the project root):

    ```
    npm run test:unit
    
    ```

    You should see output indicating tests for `calculator.js` are running and passing.

### 3. Run Integration Tests (Cypress)

Integration tests verify the end-to-end flow of the application, including UI interaction, JavaScript logic, and result display.

* **Ensure the local web server is running** (from step 1: `npx http-server public -p 8000`).

* In a **separate** terminal window (from the project root):

    ```
    npm run test:integration
    
    ```

    This will open the Cypress Test Runner UI. You can select `app.test.js` to run the integration tests in a browser.

## Testing Concepts Explained in this Project

This project serves as a clear example for understanding:

* **Unit Testing:** Focused on testing the smallest, isolated parts of your code. In this project, `calculator.js` is the "unit." Its functions (`add`, `subtract`, `multiply`, `divide`) are tested independently, ensuring their logic is sound regardless of how they are used by the UI. These tests are fast and pinpoint bugs precisely within the core logic.

* **Integration Testing:** Focused on testing how different parts of your system interact and work together as a whole. In this project, `app.js` integrates `calculator.js` with the HTML UI. Integration tests simulate a user typing into inputs, clicking buttons, and then assert that the correct results are displayed on the page. These tests confirm that the entire flow, from user input to output, is functioning correctly.