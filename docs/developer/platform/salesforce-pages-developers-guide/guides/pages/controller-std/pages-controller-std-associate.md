---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a10c10a766a93b3c9cee6c92c13b37ba3fb211ccbee02526bafa77a32ae31e3
title: Associating a Standard Controller with a Visualforce Page
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/controller-std/pages-controller-std-associate.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-std-associate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f39100dbdea4dc7d9ec9e11f29f52fbf0e3705cf428337463b27869d76837de
products:
  - Salesforce Platform
---

# Associating a Standard Controller with a Visualforce Page

To associate a standard controller with a Visualforce page, use the `standardController` attribute on the `<apex:page>` tag and assign it the name of any Salesforce object that can be queried using the Lightning Platform API.

For example, to associate a page with the standard controller for a custom object named MyCustomObject, use the following markup:


```markup
<apex:page standardController="MyCustomObject__c">
</apex:page>
```

**note:** When you use the `standardController` attribute on the `<apex:page>` tag, you cannot use the `controller` attribute at the same time.

