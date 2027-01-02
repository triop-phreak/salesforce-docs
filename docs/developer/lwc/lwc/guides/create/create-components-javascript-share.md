---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8332e51f9865de56b8a0142b4fed0b1900e5e2cb7baefbd326edf646ab704b32
title: Additional JavaScript Files
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-javascript-share.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-javascript-share.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88310edc2e2918a08bc59b8ccc721c33166f0a84606aa46c96a183721944ff06
products:
  - Salesforce Platform
---
# Additional JavaScript Files

In addition to the JavaScript file that creates the HTML element, a component’s folder can contain other JavaScript files. Use these JavaScript files to structure code in UI components, and share code from API module components.

These additional JavaScript files must be ES6 modules and must have names that are unique within the component’s folder.

```javascript
myComponent
   ├──myComponent.html
   ├──myComponent.js
   ├──myComponent.js-meta.xml
   ├──myComponent.css
   ├──someUtils.js
   └──someMoreUtils.js
```

Export functions and variables in the JavaScript files so they can be imported by the component’s main JavaScript file.

**See Also**

- [Share JavaScript Code](https://developer.salesforce.com/docs/platform/lwc/js/js-share-code.md)
