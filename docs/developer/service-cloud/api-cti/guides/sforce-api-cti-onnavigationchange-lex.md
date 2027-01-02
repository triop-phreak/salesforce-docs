---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f7b096f5253c237d6ab5deb4baffea618443d09c7980ee495d4b792d441ffc0
title: onNavigationChange() for Lightning Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-cti/guides/sforce-api-cti-onnavigationchange-lex.md
canonical_url: https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-onnavigationchange-lex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7452110979d6d9878f0250e1a967b308bbce3e3568522ede7edd5bd6a16a1c67
products:
  - Service Cloud
---

# onNavigationChange() for Lightning Experience

## Usage

Registers a function to call when one of the following actions occur:


-   The URL of the page changes
-   In a standard app in Lightning Experience, a user navigates between browser tabs or windows and the document comes back into focus. If the document doesn’t come back into focus, the listener isn’t invoked. Also, internal navigation actions that open a new record modal, such as the screenPop() method, will invoke the listener.
-   In a console app in Lightning Experience, a user navigates between primary tabs and subtabs in a console, or the document comes back into focus when a user navigates between browser tabs or windows.
-   In a console app, a tab is refreshed, such as when you create a new case in a console and save it.

For example, the listener is invoked when a user navigates away from a browser tab and then comes back to the tab.

This method is available in API version 38.0 or later.

## Syntax

```javascript
sforce.opencti.onNavigationChange({
     listener: FUNCTION
});
```

## Arguments

|Name|Type|Description|
|------|------|-------------|
|`listener`|function|JavaScript method called upon a navigation change.|


## Sample Code–HTML and JavaScript


```html
<html>
  <head>
    <script type="text/javascript" src="https://domain:port/support/api//lightning/opencti_min.js"></script>
    <script type="text/javascript">
      var listener = function(payload) {
        console.log('Navigation change occurred. Payload: ', payload);
      };

      // Register the listener.
      window.addEventListener('load', function() {
        sforce.opencti.onNavigationChange({listener: listener});
      });
   </script>
  </head>
</html>
```

## Payload

The payload object passed to each call to the listener method contains the following fields.

When you switch from a record detail page to a list view, this method returns:


-   In Lightning Experience, only the `url`
-   In Lightning Experience console apps, nothing is returned because the listener isn’t invoked

<sfdocstbl><table><col /><col /><col /><thead><tr><th>Name</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td>url</td><td>string</td><td>Provides the URL of the page the user navigated to.</td></tr><tr><td>recordId</td><td>string</td><td>If the user navigated to a Salesforce record, such as an account or case, the loaded record ID is returned. Otherwise, the field is empty.</td></tr><tr><td>recordName</td><td>string</td><td>If the user navigated to a Salesforce record, the loaded record name. Otherwise, the field is empty.</td></tr><tr><td>objectType</td><td>string</td><td>If the user navigated to a Salesforce record, the loaded object type, such as an account or case. Otherwise, the field is empty.</td></tr><tr><td>accountId or contactId</td><td>string</td><td>If the page the user navigated to is the record home of a person account, the associated account or contact ID is returned.</td></tr><tr><td>personAccount</td><td>boolean</td><td>Returned only if person accounts are enabled in your org and the user navigates to a person account.<p>If the page the user navigated to is the record home of a person account, this field is true.</p><p>If the page the user navigated to is not the record home of a person account, this field is false.</p><p>If the page the user navigated to is a business account, this field along with the accountId and contactId fields aren’t included in the payload.</p></td></tr></tbody></table></sfdocstbl>

