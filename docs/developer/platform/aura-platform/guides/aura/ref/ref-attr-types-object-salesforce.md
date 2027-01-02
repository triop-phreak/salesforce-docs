---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0b736aa7b479336f93f2c25ccc823fb28a3079e7847a968b44d70f9e53105de
title: Standard and Custom Object Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref/ref-attr-types-object-salesforce.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-attr-types-object-salesforce.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61fcc9b2abe1f91eed5084adb5a0eea0a3618c291bfa98faed1e7fce3e55c84f
products:
  - Salesforce Platform
---

# Standard and Custom Object Types

An attribute can have a type corresponding to a standard or custom object. For example, this is an attribute for a standard `Account` object:



```nolang
<aura:attribute name="acct" type="Account" />
```

This is an attribute for an `Expense__c` custom object:



```nolang
<aura:attribute name="expense" type="Expense__c" />
```

**See Also**

- [Using Apex to Work with Salesforce Records](https://developer.salesforce.com/docs/platform/aura-platform/apex/apex-records.md)
