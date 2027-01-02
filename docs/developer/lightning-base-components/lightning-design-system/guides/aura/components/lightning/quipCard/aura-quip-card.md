---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13b4ff2ad79a92ef91841cd6b7986572eabdd544fd688ea974fa242075179cef
title: Quip Card (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/quipCard/aura-quip-card.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-quip-card.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 803c18d51a41201ecd4f0b735c577b7328d8856abf5caa6d258ee42a713bbb96
products:
  - Salesforce Platform
---
# Quip Card (Beta)

**`lightning:quipCard`**

Displays a list of Quip files. For Aura components only.

**For Use In**

Lightning Experience, Experience Builder Sites, Lightning Out (Beta), Standalone Lightning App


**Develop**


**note:** `lightning:quipCard` is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

A `lightning:quipCard` component displays a list of Quip files that have been attached to a particular record. Clicking on any list item opens the respective Quip file in a new tab.

The card supports 3 actions to attach Quip files:

- Search for an existing Quip file.
- Create a new Quip document.
- Create a new Quip spreadsheet.

Here's an example of a Quip card. The `parentRecordId` value must be a valid 15 character Salesforce record ID.

```html
<aura:component>
  <lightning:quipCard parentRecordId="XXXXXXXXXXXXXXX" />
</aura:component>
```



**Specifications**



