---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0cb6eea6b3aa6592c70075cff37e2c7e6da15e52406efc25084b51da0a6c94d
title: Applying SLDS to Visualforce Pages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/salesforce1/developer/dev-best-practices/vf-dev-best-practices-slds-apply.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/vf-dev-best-practices-slds-apply.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85fba5d31babfebece512ec379d1c62e3c067b7ebafcbdadab6a7094a859fb54
products:
  - Salesforce Platform
---

# Applying SLDS to Visualforce Pages

You can use the Lightning Design System (SLDS) to build Visualforce pages that match the look and feel of the Salesforce mobile app. To use SLDS, it takes some tweaks in your code and a few things to remember. For the most part, Visualforce code that uses SLDS works without issue.

## Using SLDS in Visualforce Pages

Every time you use SLDS, add `<apex:slds />` to your page and wrap your code in a scoping class, `<div class="slds-scope">...</div>`.

```visualforce
<apex:page showHeader="false" standardStylesheets="false" sidebar="false" applyHtmlTag="false" applyBodyTag="false" docType="html-5.0">

  <!-- Import the Design System style sheet -->
  <apex:slds />

    <!-- REQUIRED SLDS WRAPPER -->
    <div class="slds-scope">
```

Many of the best practices we’ve discussed for Visualforce development for mobile apply here as well. Apex tags such as `<apex:pageblock>` and `<apex:inputField>` are not yet supported for use with SLDS.

## SLDS Class Naming

SLDS uses a standard class naming convention called Block-Element-Modifier syntax (BEM) to make the class names less ambiguous.

-   A block represents a high-level component (for example, `car`).
-   An element represents a descendant of a component (`car__door`).
-   A modifier represents a particular state or variant of a block or element (`car__door--red`).

