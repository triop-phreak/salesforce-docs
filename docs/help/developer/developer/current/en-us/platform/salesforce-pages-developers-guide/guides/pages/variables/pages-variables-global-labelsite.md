---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa6b3ad8f9c1ab1b6c3317fb11978e0f39b7921377595e64809a079bf966b4c8
title: $Label.Site
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/variables/pages-variables-global-labelsite.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-labelsite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e059983284071a348f02a6dbf970b753645e07fe6927f09a6eb2e98f1caaad58
products:
  - Salesforce Platform
---

# $Label.Site

A global merge field type used to reference a standard Sites label in a Visualforce page. As with all standard labels, the label’s message displays according to the user’s language and locale. You can’t modify the message of a standard Sites label. To use a custom message, create a custom label, and then reference the label with the `$Label` global variable.

## Usage

Use this expression in a Visualforce page to access a standard Sites label. When the application server constructs the page to be presented to the end-user’s browser, the value returned depends on the language and locale of the user.

## Example

```visualforce
<apex:page>
    <apex:pageMessage severity="info" 
        strength="1" 
        summary="{!$Label.Site.temp_password_sent}" 
    />
</apex:page>
```

