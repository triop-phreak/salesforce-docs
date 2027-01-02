---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4fc7428e2aa64bd81e222ba443bd8cb9f7c4995a1bfb739cf04e76b7204713e
title: Error Handling with Promises
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/lightning-api/sforce-api-console-lightning-error-handling-promises.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-lightning-error-handling-promises.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06b60316754e538784deeddcbbff378092a7a999ae016c9c77ee1937b04ecd79
products:
  - Service Cloud
---

# Error Handling with Promises

Promises can simplify code that handles the success or failure of asynchronous calls. To use error handling with promises, use the `catch()` method on the promise that is returned from calling an API method.

The `catch()` method returns a promise and accepts a single function parameter that’s called if the promise is rejected. This function has one argument that shows the reason for the rejection. The promise returned by `catch()` is rejected if the function that is passed in either throws an error or returns a promise that’s rejected. Otherwise, the promise is resolved.

## Best Practices for Error Handling

When handling errors for Lightning console apps, consider validating the input, logging the error message, and provide user feedback if the method fails. For example, if you use [`setSelectedNavigationItem()`](https://developer.salesforce.com/docs/service/api-console/guide/navigationitemapi/sforce-api-console-lightning-setselectednavigationitem.md), check that the developer name is valid and handle any errors accordingly.

The example uses `console.error` and `console.log` for simplicity. To show an error notification in the UI, use [`lightning/platformShowToastEvent`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-platform-show-toast-event.html) or [`lightning/toast`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-toast.html?type=Develop) instead.

```javascript
import { setSelectedNavigationItem } from 'lightning/platformNavigationItemApi';

async safeNavigate(developerName) {
    // Validate input
    if (!developerName || typeof developerName !== 'string') {
        console.error('Invalid developer name provided');
        return false;
    }

    try {
        await setSelectedNavigationItem(developerName);
        return true;
    } catch (error) {
        // Log error details
        console.error('Navigation failed:', {
            developerName,
            error: error.message,
            stack: error.stack
        });

        // Show user-friendly message
        this.dispatchEvent(new CustomEvent('navigationerror', {
            detail: { message: 'Unable to navigate. Please try again.' }
        }));

        return false;
    }
}
```

## Common Lightning Console Errors

Here are several common errors that you can encounter when working with Lightning Console JavaScript API.

- Error: This API is only available in Lightning console apps.

    - : This error is thrown when an API method is called from outside a console app.

      ```javascript
      try {
          await focusNavigationItem();
      } catch (error) {
          if (error.message.includes('console')) {
              console.log('Not running in a console app');
          }
      }
      ```

- Error: setSelectedNavigationItem requires a valid developerName parameter

    - : This error is thrown when the `setSelectedNavigationItem()`contains an invalid developer name.

      ```javascript
      try {
          await setSelectedNavigationItem('');
      } catch (error) {
          console.error('Invalid parameter:', error.message);
      }
      ```

- Error: Navigation item doesn't exist

    - : This error is thrown when the navigation item isn’t found.

      ```javascript
      try {
          await setSelectedNavigationItem('NonExistentItem');
      } catch (error) {
          console.error('Navigation item not found:', error);
      }
      ```

- Error: "The selected navigation item has unsaved changes. Save the changes, then try again.

    - : This error is thrown when you have unsaved changes.

      ```javascript
      try {
          await refreshNavigationItem();
      } catch (error) {
          if (error.message.includes('unsaved changes')) {
              console.log('Please save changes before refreshing');
          }
      }
      ```

