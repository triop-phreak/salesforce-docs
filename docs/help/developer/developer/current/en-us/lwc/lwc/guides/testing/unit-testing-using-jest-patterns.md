---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ebce2a15dcd53fbf78b19aca754d5d4d92cb366e20d7fe829675873fe6d4e557
title: Jest Test Patterns and Mock Dependencies
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/testing/unit-testing-using-jest-patterns.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/unit-testing-using-jest-patterns.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9601fad377022621d639320b7761ba86f055bce382f565ae79353fc757de22a0
products:
  - Salesforce Platform
---
# Jest Test Patterns and Mock Dependencies

While testing with Jest, follow these patterns and practices to isolate behavior and maximize the efficiency of your unit tests.

## Test a Property Change

Let’s start by looking at a simple property change. Component rerendering upon a property change is asynchronous, so the order in which something is added to the DOM isn’t always predictable. We recommend that your test waits for a value change to be reflected in the DOM before checking for the expected behavior. One technique uses a `Promise.resolve()` statement to check the value after the page element changes, as follows:

1.  Add your component to the DOM.
2.  Change the property value.
3.  Wait for the component to rerender by returning a `Promise.resolve()` value.

```javascript
it("Renders with Hello Matt", () => {
  const element = createElement("c-hello-component", {
    is: HelloComponent,
  });
  document.body.appendChild(element);

  element.person = "Matt";

  return Promise.resolve().then(() => {
    const pTag = element.shadowRoot.querySelector("p");
    expect(pTag.textContent).toEqual("Hello, Matt!");
  });
});
```

**tip:** For more information, see the blog post [Testing Lightning Web Components by Matt Goldspink at Vlocity](https://www.mattgoldspink.co.uk/testing-lightning-web-components/).

## Test a Component with Attributes

To expand on our example, let’s add an attribute. Attributes let you change one value in a test to see how a change renders. Use a `Object.assign()` statement to set an attribute before the `appendChild` call like:

```javascript
Object.assign(element, attributes);
document.body.appendChild(element);
```

For example, let’s set the background color in our initial test to red:

```javascript
it("Renders with Hello Matt", () => {
  const element = createElement("c-hello-component", {
    is: HelloComponent,
  });
  Object.assign(element, { backgroundColor: "red" });
  document.body.appendChild(element);

  element.person = "Matt";

  return Promise.resolve().then(() => {
    const pTag = element.shadowRoot.querySelector("p");
    expect(pTag.textContent).toEqual("Hello, Matt!");
  });
});
```

## Mocking

Your unit testing likely involves more than just an update to a simple UI element. Some code is dependent upon the behavior of certain dependencies, such as imported modules, Lightning base components, and event handlers. But, you want your code to be in a consistent environment, free from variable behavior and timing of server calls, database requests or remote access API. The following sections include guidance on mocking behavior of these dependencies for unit testing. Mocking is a common testing practice that isolates the behavior of the code you’re testing.
Your unit testing likely involves more than just an update to a simple UI element. Some code is dependent upon the behavior of certain dependencies, such as imported modules, Lightning base components, and event handlers. But, you want your code to be in a consistent environment, free from variable behavior and timing of server calls, database requests or remote access API. The following sections include guidance on mocking behavior of these dependencies for unit testing. Mocking is a common testing practice that isolates the behavior of the code you’re testing.

## Lightning Base Component Mocks

Salesforce provides mock components in the [sfdx-lwc-jest repo](https://github.com/salesforce/sfdx-lwc-jest/) and you can find the source for the components in the [lightning-stubs directory](https://github.com/salesforce/sfdx-lwc-jest/tree/master/src/lightning-stubs). Use these mock components for tests that include base components. The mock components match the API of the actual components but don’t have all the functionality so they serve as good resources for testing. Even though these mock components don’t fire any events, you can still invoke their event handlers.

For example, look at the [`miscToastNotification.js`](https://github.com/trailheadapps/lwc-recipes/blob/main/force-app/main/default/lwc/miscToastNotification/__tests__/miscToastNotification.test.js) example in our [lwc-recipes repo](https://github.com/trailheadapps/lwc-recipes/). To simulate user input, the `inputTitleEl` constant references a mock `lightning-input` element provided by sfdx-lwc-jest. We can still query for it in the DOM and dispatch an event from it to invoke the `change` handler we wired up to it. We use a mock component to maintain control over the input values since we only want to test the behavior of the notification.

```javascript
// Select input field for simulating user input
const inputMessageEl = element.shadowRoot.querySelector('lightning-input[data-id="messageInput"]');
inputMessageEl.value = TOAST_MESSAGE;
inputMessageEl.dispatchEvent(new CustomEvent("change"));
```

Keep the following in mind as you work with our mock components.

- We recommend that your tests don’t rely on the order in which slots are rendered. For example, say that there are two named slots: `actions` and `todos`. If the expected content is present, your test passes even if the mock (or real) component swaps the order in which those slots are rendered.
- Lightning base components have some properties that aren’t reflected as attributes in the DOM. For example, in `lightning-button` you can set the property `iconPosition`, which is used to determine which SLDS class to use for the button and isn't a rendered value. Design your test cases to account for this behavior, and don’t assume that all properties are reflected as attributes.
- No events are fired from these mocks but you can call `dispatchEvent()` against them.

## Event Handler Mocks

Looking at the same [`miscToastNotification.js`](https://github.com/trailheadapps/lwc-recipes/blob/main/force-app/main/default/lwc/miscToastNotification/__tests__/miscToastNotification.test.js) example, you can see a mock event handler, too. This test defines several constant values, then the `ShowToastEventName` event triggers `jest.fn()` that inserts the constants into the `lightning-input` element.

```javascript
const TOAST_TITLE = "The Title";
const TOAST_MESSAGE = "The Message";
const TOAST_VARIANT = "warning";

// Create initial element
const element = createElement("c-misc-toast-notification", {
  is: MiscToastNotification,
});
document.body.appendChild(element);

// Mock handler for toast event
const handler = jest.fn();
// Add event listener to catch toast event
element.addEventListener(ShowToastEventName, handler);
```

At the end of the test, verify that the event handler was called as expected, and with the correct parameters.

```javascript
return Promise.resolve().then(() => {
  // Check if toast event has been fired
  expect(handler).toHaveBeenCalled();
  expect(handler.mock.calls[0][0].detail.title).toBe(TOAST_TITLE);
  expect(handler.mock.calls[0][0].detail.message).toBe(TOAST_MESSAGE);
  expect(handler.mock.calls[0][0].detail.variant).toBe(TOAST_VARIANT);
});
```

## Module Import Mocks

To create references to mock components for more control over component behavior, add [`moduleNameMapper`](https://jestjs.io/docs/configuration#modulenamemapper-objectstring-string--arraystring) settings in the `jest.config.js` file. To see an example, look at how [`jest.config.js`](https://github.com/trailheadapps/lwc-recipes/blob/master/jest.config.js) in the lwc-recipes repo references some mock components with module names.

```javascript
const { jestConfig } = require("@salesforce/sfdx-lwc-jest/config");
module.exports = {
  ...jestConfig,
  moduleNameMapper: {
    "^@salesforce/apex$": "<rootDir>/force-app/test/jest-mocks/apex",
    "^lightning/navigation$": "<rootDir>/force-app/test/jest-mocks/lightning/navigation",
    "^lightning/platformShowToastEvent$":
      "<rootDir>/force-app/test/jest-mocks/lightning/platformShowToastEvent",
    "^lightning/uiRecordApi$": "<rootDir>/force-app/test/jest-mocks/lightning/uiRecordApi",
  },
};
```

Now, let’s look at how this configuration is used in [`miscToastNotification.test.js`](https://github.com/trailheadapps/lwc-recipes/blob/main/force-app/main/default/lwc/miscToastNotification/__tests__/miscToastNotification.test.js) in the lwc-recipes repo. It has an `import` statement:

```javascript
import { ShowToastEventName } from "lightning/platformShowToastEvent";
```

Without the `moduleNameMapper` entry, this `import` statement resolves to the stub [https://github.com/salesforce/sfdx-lwc-jest/blob/master/src/lightning-stubs/platformShowToastEvent/platformShowToastEvent.js](https://github.com/salesforce/sfdx-lwc-jest/blob/master/src/lightning-stubs/platformShowToastEvent/platformShowToastEvent.js).

With the `moduleNameMapper` entry, this `import` statement resolves to the jest-mocks custom stub [https://github.com/trailheadapps/lwc-recipes/blob/master/force-app/test/jest-mocks/lightning/platformShowToastEvent.js](https://github.com/trailheadapps/lwc-recipes/blob/master/force-app/test/jest-mocks/lightning/platformShowToastEvent.js). The mock stub has custom logic that adds other properties to the event object.

**note:** If you override the default `jest.config.js` file with a custom `setupFilesAfterEnv` option, merge the values with those values defined in `@salesforce/sfdx-lwc-jest/config`.

## `@salesforce` Scoped Imports

In your test environment, your component likely doesn’t have access to your production schema. When you import references to namespaces, mock the return value as a placeholder during the test.

In Jest tests, we use a [jest-transformer](https://github.com/salesforce/lwc-test/tree/master/packages/%40lwc/jest-transformer) to convert the `@salesforce/label` import statement into a variable declaration. The value is set to the label path. By default, `myImport` is assigned a string value of `c.specialLabel`. You can use `jest.mock()` to provide your own value for an import. This example returns the string `value set in test` instead of `c.specialLabel`.

```javascript
import myImport from "@salesforce/label/c.specialLabel";

jest.mock(
  "@salesforce/label/c.specialLabel",
  () => {
    return { default: "value set in test" };
  },
  { virtual: true },
);
```

## Looking for More Examples?

See the [lwc directory of our lwc-recipes repo](https://github.com/trailheadapps/lwc-recipes/tree/master/force-app/main/default/lwc). Many recipes have a `__tests__` directory with commented jest tests.

**See Also**

- [Write Jest Tests for Lightning Web Components That Use the Wire Service](https://developer.salesforce.com/docs/platform/lwc/testing/unit-testing-using-wire-utility.md)
- [Write Jest Tests: Test Imperative Apex Methods](https://developer.salesforce.com/docs/platform/lwc/guide/unit-testing-using-jest-create-tests.md#test-imperative-apex-methods)
