---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9615827d09e268a5649725139d5fbe69a7ee388a7cc2e099e01b49cc11c8f659
title: Validate User Input for Custom Flow Screen Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-flow-validate-user-input-for-custom-components.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-validate-user-input-for-custom-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bfe4b69eb0fe59bba46d04b2e04f473f17edf5e59863fc9f48ecff35688d32df
products:
  - Salesforce Platform
---
# Validate User Input for Custom Flow Screen Components

Add validation to your custom screen components.

To use flow’s validation capabilities, create a function called `validate()` in your component’s JavaScript file. For `errorMessage`, enter your custom error message.

```javascript
// sampleValidate.js
@api
validate() {
  if(/* true conditions */) {
    return { isValid: true };
    }
  else {
    // If the component is invalid, return the isValid parameter
    // as false and return an error message.
    return {
      isValid: false,
      errorMessage: '/*A message that explains what went wrong.*/'
    };
  }
}

```

Arrow function expressions don’t work for validation in components with a `target` of `lightning__FlowScreen`. For example, this arrow function expression does **not** work for flow screen validation:

```javascript
// sampleValidate.js - DOESN'T WORK
@api
validate = () => {
  if(/* true conditions */) {
    return { isValid: true };
    }
  else {
    // This won't be recognized by Flow
    return {
      isValid: false,
      errorMessage: '/*A message that explains what went wrong.*/'
    };
  }
}
```

**See Also**

- [Call Apex Methods](https://developer.salesforce.com/docs/platform/lwc/apex/apex.md)
- [Call Apex Methods Imperatively](https://developer.salesforce.com/docs/platform/lwc/apex/apex-call-imperative.md)
- [Customize Input Validation Errors for Screen Components](https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-validate-external-internal-input.md)
