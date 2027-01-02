---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b74744d3d4fd7902488fab5be93a778108902f3cf20dda15e9eb33a6403cfa70
title: Write Jest Tests for Lightning Web Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/testing/unit-testing-using-jest-create-tests.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/unit-testing-using-jest-create-tests.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 561be3a1786238f1dc3df79879ba6e7516ceb3868c9f66362e12045c5bda67de
products:
  - Salesforce Platform
---
# Write Jest Tests for Lightning Web Components

Write your component tests in local JavaScript files. Commit them to version control along with the component itself. Jest tests aren’t saved to Salesforce.

Jest tests are written, saved, and run differently than Jasmine or Mocha tests written for the Lightning Testing Service. Jest tests are local only, and are saved and run independently of Salesforce.

You can use the Salesforce CLI command [`sf force lightning lwc test create`](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_force_lightning.htm#cli_reference_force_lightning) to create a test directory and a boilerplate test file within the directory. The following command creates a test directory and file for testing the `myButton` Lightning web component.

```bash
sf force lightning lwc test create -f force-app/main/default/lwc/myButton/myButton.js
```

## Component Folder Structure

After you use the Salesforce CLI `create` command, you see a folder named `__tests__` at the top level of your component’s bundle directory, such as `force-app/main/default/lwc/myButton/__tests__`. Otherwise, create the folder yourself. Save all tests for this component inside the `__tests__` folder. Share tests with other team members or systems by committing the `__tests__` folder to version control.

## Update .forceignore

To ensure that the `__tests__` folder and its contents are never saved to Salesforce, add this glob pattern to the `.forceignore` file for each of your projects. The Salesforce CLI command [`sf force lightning lwc test setup` does this task for you.](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_force_lightning.htm#cli_reference_force_lightning)

```ascii
**/__tests__/**
```

This pattern ensures that Salesforce DX commands that push, pull, or transform code and metadata ignore the `__tests__` folder and its contents.

## Test File Naming Conventions

Jest runs JavaScript files in the `__tests__` directory. Test files must have names that end in `.js`, and we recommend that tests end in `.test.js`. You can have a single test file with all of your component tests, or you can have multiple files to organize related tests. Test files can be placed in sub folders.

## Write a Basic Test

To become an accomplished tester, learn how to use Jest. In particular, learn the syntax of the many [matchers provided with Jest](https://jestjs.io/docs/using-matchers). We don’t cover general Jest usage here because [the Jest documentation](https://jestjs.io/docs/getting-started) is excellent. We focus on the specifics of using Jest with Lightning web components.

Jest tests for a Lightning web component should test the behavior of a single component in isolation, with minimal dependencies on external components or services.

Let’s look at `hello.test.js`, which is the test for the `hello` Lightning web component in the [`lwc-recipes`](https://github.com/trailheadapps/lwc-recipes/tree/master/force-app/main/default/lwc/hello) repo.

```javascript
// hello.test.js
import { createElement } from "lwc";
import Hello from "c/hello";

describe("c-hello", () => {
  afterEach(() => {
    // The jsdom instance is shared across test cases in a single file so reset the DOM
    while (document.body.firstChild) {
      document.body.removeChild(document.body.firstChild);
    }
  });

  it("displays greeting", () => {
    // Create element
    const element = createElement("c-hello", {
      is: Hello,
    });
    document.body.appendChild(element);

    // Verify displayed greeting
    const div = element.shadowRoot.querySelector("div");
    expect(div.textContent).toBe("Hello, World!");
  });
});
```

Let’s walk through the code and learn about each section of the test file. All tests must use this structure.

### Imports

First, the test imports the `createElement` method. This method is available only in tests. The code must also import the component to test, which in this case is `c/hello`. Use these imports later to create the component under test.

```javascript
import { createElement } from "lwc";
import Hello from "c/hello";
```

### `describe` block

A `describe` block defines a test suite. A test suite contains one or more tests that belong together from a functional point of view.

```javascript
describe('c-hello', () => {
  ...
});
```

We recommend having a top level `describe` block with a description matching the component name. Add more `describe` blocks that group functionality only if necessary.

For `hello.test.js`, a single `describe` is sufficient. For more complex components, it may make sense to have several `describe` blocks that group things into categories like error scenarios, empty input, wired data, regular data, and so on.

### Clean Up Between Tests

The Jest [`afterEach()`](https://jestjs.io/docs/api#aftereachfn-timeout) method resets the DOM at the end of the test.

Since a browser isn’t running when tests run, Jest uses `jsdom` to provide an environment that behaves much like a browser’s DOM or `document`. Jest has a dependency on `jsdom`, which is a Node.js project, so `jsdom` is downloaded during installation of the `sfdx-lwc-jest` project the same way Jest itself is.

Each test file shares a single instance of `jsdom`, and changes aren’t reset between tests inside the file. Therefore it’s a best practice to clean up between tests, so that a test’s output doesn’t affect any other test.

```javascript
afterEach(() => {
  // The jsdom instance is shared across test cases in a single file so reset the DOM
  while (document.body.firstChild) {
    document.body.removeChild(document.body.firstChild);
  }
});
```

Jest also has other methods that you can use to perform setup and cleanup tasks. See [`jestjs.io/docs/en/setup-teardown`](https://jestjs.io/docs/setup-teardown).

### `it` (or `test`) block

**note:** `it` is an alias for [`test`](https://jestjs.io/docs/api#testname-fn-timeout). Use whichever word allows you to describe the expected behavior accurately.

An `it` block describes a single test. A test represents a single functional unit that you want to test. Write the `it` to describe the expected behavior of that function. For example, the `hello` component displays “Hello, World!”, so the `it` block tests that the hello component displays a greeting.

```javascript
it('displays greeting', () => {
    ...
});
```

### Create Test Component

The test uses the imported `createElement` method to create an instance of the component to test, in this case, `c-hello`.

```javascript
const element = createElement("c-hello", {
  is: Hello,
});
```

### Add Test Component to the DOM

The test then calls `appendChild` to add the component to the test’s version of `document`.

The `appendChild()` call inserts the component into the DOM and the lifecycle hooks `connectedCallback()` and `renderedCallback()` are called.

```javascript
document.body.appendChild(element);
```

The next step is to use a standard DOM query method to search the DOM for the element. Use `element.shadowRoot` as the parent for the query. It's a test-only API that lets you peek across the shadow boundary to inspect a component’s shadow tree. It’s the test equivalent of `this.template`.

```javascript
const div = element.shadowRoot.querySelector("div");
```

### Use Asserts

Finally, the `expect` statement is an assertion of the success condition: that the text of the element is “Hello, World!”

```javascript
const div = element.shadowRoot.querySelector("div");
expect(div.textContent).toBe("Hello, World!");
```

Jest supports lots of matchers like `toBe` and `toMatchObject` that make it easy to check that a value meets a condition. See [`jestjs.io/docs/en/expect`](https://jestjs.io/docs/expect).

## Test the Navigation Service

To test a component that extends `NavigationMixin(LightningElement)`, create a mock navigation plugin. The `sfdx-lwc-jest` package includes a [`lightning/navigation` mock](https://github.com/salesforce/sfdx-lwc-jest/blob/master/src/lightning-stubs/navigation/navigation.js) by default. To use the mock, you must [provide a jest config](https://developer.salesforce.com/docs/platform/lwc/guide/unit-testing-using-jest-advanced.md).

Here's an example mock that's used by many navigation components in the lwc-recipes repo.

```
/**
 * For the original lightning/navigation mock that comes by default with
 * @salesforce/sfdx-lwc-jest, see:
 * https://github.com/salesforce/sfdx-lwc-jest/blob/master/src/lightning-stubs/navigation/navigation.js
 */

import { createTestWireAdapter } from '@salesforce/wire-service-jest-util';
export const CurrentPageReference = createTestWireAdapter(jest.fn());

const Navigate = Symbol('Navigate');
const GenerateUrl = Symbol('GenerateUrl');

// We need the mock to reset between tests, so we hold the state in jest.fn() objects.
// We use Jest's reflection methods to implement the two CalledWith helpers below so we don't need to update all the existing tests.
// A cleaner implementation would just export these two mocks directly for consumption by the test authors to verify the state.
export const mockNavigate = jest.fn();
export const mockGenerate = jest.fn();

export const NavigationMixin = (Base) => {
    return class extends Base {
        [Navigate](pageReference, replace) {
            mockNavigate({ pageReference, replace });
        }
        [GenerateUrl](pageReference) {
            mockGenerate({ pageReference });
            return new Promise((resolve) => resolve('https://www.example.com'));
        }
    };
};
NavigationMixin.Navigate = Navigate;
NavigationMixin.GenerateUrl = GenerateUrl;

/*
 * Tests do not have access to the internals of this mixin used by the
 * component under test so save a reference to the arguments the Navigate method is
 * invoked with and provide access with this function.
 */
export const getNavigateCalledWith = () => {
    // If the mock was never called, return the object with undefined properties.
    // This prevents exceptions when tests destructure this object, allowing them to
    // fail in more expected ways as the test verifies properties on the pageReference object.
    if (mockNavigate.mock.calls.length === 0) {
        return {
            pageReference: undefined,
            replace: undefined
        };
    }

    // The mock was called, so return the most recent last call.
    // Because the mock is called with a single object, it's at the zero index.
    return mockNavigate.mock.lastCall[0];
};

export const getGenerateUrlCalledWith = () => {
    // If the mock was never called, return the object with undefined properties.
    // This prevents exceptions when tests destructure this object, allowing them to
    // fail in more expected ways as the test verifies properties on the pageReference object.
    if (mockGenerate.mock.calls.length === 0) {
        return {
            pageReference: undefined
        };
    }

    // The mock was called, so return the most recent last call.
    // Because the mock is called with a single object, it's at the zero index.
    return mockGenerate.mock.lastCall[0];
};

```

Use the mock with a `jest.config.js` config file.

```
const { jestConfig } = require('@salesforce/sfdx-lwc-jest/config');
const setupFilesAfterEnv = jestConfig.setupFilesAfterEnv || [];
setupFilesAfterEnv.push('<rootDir>/jest-sa11y-setup.js');
module.exports = {
    ...jestConfig,
    moduleNameMapper: {
        // Jest mocks
        '^@salesforce/apex$': '<rootDir>/force-app/test/jest-mocks/apex',
        '^@salesforce/schema$': '<rootDir>/force-app/test/jest-mocks/schema',
        '^lightning/navigation$':
            '<rootDir>/force-app/test/jest-mocks/lightning/navigation',
        '^lightning/platformShowToastEvent$':
            '<rootDir>/force-app/test/jest-mocks/lightning/platformShowToastEvent',
        '^lightning/uiRecordApi$':
            '<rootDir>/force-app/test/jest-mocks/lightning/uiRecordApi',
        '^lightning/messageService$':
            '<rootDir>/force-app/test/jest-mocks/lightning/messageService',
        '^lightning/actions$':
            '<rootDir>/force-app/test/jest-mocks/lightning/actions',
        '^lightning/modal$':
            '<rootDir>/force-app/test/jest-mocks/lightning/modal',
        '^lightning/refresh$':
            '<rootDir>/force-app/test/jest-mocks/lightning/refresh',
        '^lightning/logger$':
            '<rootDir>/force-app/test/jest-mocks/lightning/logger'
    },
    setupFiles: ['jest-canvas-mock'],
    setupFilesAfterEnv,
    testTimeout: 10000
};

```

## Test Imperative Apex Methods

When you call Apex methods imperatively, the Apex code doesn't run in your Jest tests. You need to mock the Apex method to return test data.

To mock Apex methods, update your `jest.config.js` file to include a `moduleNameMapper` entry for `@salesforce/apex`. This entry tells Jest where to find your mock Apex methods.

```javascript
moduleNameMapper: {
  '^@salesforce/apex$': '<rootDir>/force-app/test/jest-mocks/apex'
}
```

### Test a Create Operation

Let's look at a component that creates a contact record by calling an Apex method imperatively.

```javascript
// contactCreator.js
import { LightningElement } from 'lwc';
import createContact from '@salesforce/apex/ContactController.createContact';

export default class ContactCreator extends LightningElement {
  async handleCreate() {
    const result = await createContact({ lastName: 'Smith' });
    this.contactId = result.id;
  }
}
```

Create a mock Apex controller in `force-app/test/jest-mocks/apex/ContactController.js`.

```javascript
// ContactController.js
export const createContact = jest.fn();
```

Here's the test for this component.

```javascript
// contactCreator.test.js
import { createElement } from 'lwc';
import ContactCreator from 'c/contactCreator';
import createContact from '@salesforce/apex/ContactController.createContact';

describe('c-contact-creator', () => {
  afterEach(() => {
    while (document.body.firstChild) {
      document.body.removeChild(document.body.firstChild);
    }
    jest.clearAllMocks();
  });

  it('creates contact', async () => {
    // Mock the Apex method to return an ID
    const mockContactId = '003000000000001';
    createContact.mockResolvedValue({ id: mockContactId });

    // Create a component and call the method
    const element = createElement('c-contact-creator', {
      is: ContactCreator
    });
    document.body.appendChild(element);
    element.handleCreate();

    // Wait for async operation
    await Promise.resolve();

    // Verify Apex was called and component state updated
    expect(createContact).toHaveBeenCalledWith({ lastName: 'Smith' });
    expect(element.contactId).toBe(mockContactId);
  });
});
```

### Test Update and Delete Operations

Update and delete operations follow the same pattern. The only difference is the mock return value.

**Update Operation**

```javascript
// In the ContactController.js mock file
export const updateContact = jest.fn();

// In the contactCreator.test.js test file
updateContact.mockResolvedValue({ success: true });
```

**Delete Operation**

```javascript
// In the ContactController.js mock file
export const deleteContact = jest.fn();

// In the contactCreator.test.js test file
deleteContact.mockResolvedValue();
```

## Test Asynchronous DOM Updates

When the state of a Lightning web component changes, the DOM updates asynchronously. To ensure that your test waits for updates to complete before evaluating the result, return a resolved Promise. Chain the rest of your test code to the resolved Promise. Jest waits for the Promise chain to complete before ending the test. If the Promise ends in the rejected state, Jest fails the test.

```javascript
test("element does not have slds-icon class when bare", () => {
  const element = createElement("one-primitive-icon", { is: PrimitiveIcon });
  document.body.appendChild(element);
  // Property value is assigned after the component is inserted into the DOM
  element.variant = "bare";

  // Use a promise to wait for asynchronous changes to the DOM
  return Promise.resolve().then(() => {
    expect(element.classList).not.toContain("slds-icon");
  });
});
```

The `appendChild()` call inserts the component into the DOM and the lifecycle hooks `connectedCallback()` and `renderedCallback()` are called. The example then sets the element value _after_ the `appendChild()` call, which resembles cases where properties are set by another method or user interaction after the component is inserted into the DOM. In these cases, use a promise to wait for the asynchronous DOM update. For more information on the component lifecycle and rendering, see [Lifecycle Flow](https://developer.salesforce.com/docs/platform/lwc/create/create-lifecycle-hooks.md).

In cases where the property is set before the `appendChild()` call, the component is rendered synchronously. When the property is set before the `appendChild()` call, you don’t need to wait for asynchronous updates or return a promise.

**See Also**

- [Salesforce Developers Blog: Unit Test Lightning Web Components with Jest](https://developer.salesforce.com/blogs/2019/03/unit-test-lightning-web-components-with-jest.html)
- [Jest: Get Started](https://jestjs.io/docs/en/getting-started.html)
- [Jest: Expect Reference](https://jestjs.io/docs/expect)
- [GitHub Repo: lwc-recipes](https://github.com/trailheadapps/lwc-recipes)
- [Shadow DOM](https://developer.salesforce.com/docs/platform/lwc/create/create-dom.md)
- [Jest Test Patterns and Mock Dependencies](https://developer.salesforce.com/docs/platform/lwc/guide/unit-testing-using-jest-patterns.md)
- [Call Apex Methods Imperatively](https://developer.salesforce.com/docs/platform/lwc/apex/apex-call-imperative.md)
