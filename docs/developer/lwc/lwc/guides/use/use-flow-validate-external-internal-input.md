---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7ad306ad7a0a28184dfc830d2b807c6156eebdca42b12fc534bdc19a80ba896
title: Customize Input Validation Errors for Screen Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-flow-validate-external-internal-input.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-validate-external-internal-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1112f479018331ba1bb775d4eadcc054c9cec7fd624a33a1a5854392ceed547
products:
  - Salesforce Platform
---
# Customize Input Validation Errors for Screen Components

Create a Lightning web component that gives your screen flow users the best experience with the component’s error messages at run time. To customize where and how to display errors, implement these methods in the component to take control of rendering errors.

- `validate()`
- `setCustomValidity(externalErrorMessage: string)`
- `reportValidity()`

The flow calls the `validate()` method when a flow user navigates to the next screen or finishes the flow. The flow calls the new `setCustomValidity(externalErrorMessage: string)` method when there are input validation errors. When the `setCustomValidity(externalErrorMessage: string)` method is called, the component stores the input validation error message from the flow, so it can be displayed later. The flow calls the `reportValidity()` method when it’s time to render any errors that your component is aware of.

**See Also**

- [Example: Custom Validation for Components in Flows](https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-validate-external-internal-example.md)
