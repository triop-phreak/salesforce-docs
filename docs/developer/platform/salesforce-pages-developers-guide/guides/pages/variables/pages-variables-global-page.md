---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: deddbb20083817b45983dec10e1ee86db6d8e9e32304dd6c4897fea440ebbd1e
title: $Page
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/variables/pages-variables-global-page.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-variables-global-page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 607b257dcf40b8154d86893785787795622c1ab71b96b1a00ca5f2fddf40dc05
products:
  - Salesforce Platform
---

# $Page

A global merge field type to use when referencing a Visualforce page.

## Usage

Use this expression in a Visualforce page to link to another Visualforce page.

## Example

```visualforce
<apex:page>
  <h1>Linked</h1>
  <apex:outputLink value="{!$Page.otherPage}">
    This is a link to another page.
  </apex:outputLink>
</apex:page>
```

