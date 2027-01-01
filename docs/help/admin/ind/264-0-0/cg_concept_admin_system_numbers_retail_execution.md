---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c801aa860de02bebbbbe72f8964c9a504f12879b750a59491400cc4963cce404
title: System Numbers in Retail Execution (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_system_numbers_retail_execution.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_system_numbers_retail_execution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47ab13b6a6b0008c67b497160cc04d66c055d5d2b6849fb98595c5fa256c846d
description: Configure system number definitions so the mobile app can assign unique, human-readable identifiers, such as order, invoice, and tour numbers, to the records that field users create offline.
products:
  - Consumer Goods
release: "264"
---
# System Numbers in Retail Execution (Enhanced Model)

Configure system number definitions so the mobile app can assign unique, human-readable identifiers, such as order, invoice, and tour numbers, to the records that field users create offline.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

Two properties make system numbers special. First, the device generates them fully offline, so field users can create and number records with no connectivity. The server doesn't assign numbers later. Second, different devices never collide. Each device embeds its own identifier in the number, so two devices that number records at the same time still produce different numbers, and each device counts its own records upward.

The app assembles a system number from ordered segments, such as a fixed prefix, the device identifier, and a running counter, based on a system number definition that you configure in Salesforce. Your configuration controls which segments appear.

A system number relies on these key objects.

- **System Number (`cgcloud__System_Number__c`):** Defines the overall template, sales org scope, active status, and fallback logic.
- **System Number Segment (`cgcloud__System_Number_Segment__c`):** Defines individual components, such as sort order, lengths, pre-delimiters and post-delimiters, and counting systems.
- **System Number Last (`cgcloud__System_Number_Last__c`):** Tracks the last used counter value per device and per number definition.

**Note:** Uniqueness across sync sessions isn't automatic. Each device must upload its counter progress to the server. If a device advances its counter but doesn't sync that progress before you reinstall or restore the device, the device can resume from an older counter value and reissue numbers it already used, which creates duplicates.

- **[How a System Number is Built (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_how_system_number_is_buil.htm&release=264.0.0&type=5)**  
    The app lays the segments out from left to right and fills each one according to its type. A definition contains only the segments you add to it, in the order you choose. A definition can be as simple as a single counter, a prefix and a counter, or it can also include the device identifier and more.