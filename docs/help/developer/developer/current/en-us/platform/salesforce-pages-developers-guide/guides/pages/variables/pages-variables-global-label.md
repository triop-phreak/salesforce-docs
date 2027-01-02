---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4373fc117e334ad0dd8115ce5eb6dd78e20df4a40924885576554781747e143
title: $Label
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/variables/pages-variables-global-label.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-label.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 645f348fc085ccebd1dc773bc6338005de16021dc95b6b834dac6ea6c97a6c4f
products:
  - Salesforce Platform
---

# $Label

A global merge field type to use when referencing a custom label.

## Usage

Use this expression in a Visualforce page to access a custom label. The returned value depends on the language setting of the contextual user.​ The value returned is one of the following, in order of precedence:

## Example

```visualforce
<apex:page>
   <apex:pageMessage severity="info" 
   strength="1" 
   summary="{!$Label.firstrun_helptext}" 
   />
</apex:page>
```

**See Also**  


-   [*Salesforce Help*: Custom Labels](https://help.salesforce.com/s/articleView?id=platform.cl_about.htm&type=5)

