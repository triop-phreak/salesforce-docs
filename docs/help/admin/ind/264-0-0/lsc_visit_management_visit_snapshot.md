---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c146a92fd4fa823227290c47a8c31a9e1c3ce5d52f31bc5cb108e346ab6e58db
title: Visit Snapshot
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_visit_snapshot.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_visit_snapshot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00c446fadab8c430fcc09713ed7c5314ae636eae7fef0d2906c31de63d9ecda7
description: Visit snapshots, or denormalization, preserve the exact state of account, license, and product data at the moment a visit is finalized for compliance and auditing.
products:
  - Life Sciences
release: "264"
---
# Visit Snapshot

Visit snapshots, or denormalization, preserve the exact state of account, license, and product data at the moment a visit is finalized for compliance and auditing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

The system automatically captures values from related lookup records and stores them as static text in **AdditionalInformation** fields on the **Provider Visit** object and its child objects. This process makes sure that visit records permanently retain specific values, such as license statuses or product batch numbers, even if the source records change later.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note This feature is enabled automatically and requires no configuration.

## Capture Milestones

Data is captured automatically at two key milestones:

- When a signature is captured or a document ID is entered.
- When the visit report is submitted.

## Captured Data Points

- **Account & Location**: Account name, professional title, specific address details, and the user name.
- **License Information**: State, DEA, and State Distributor (SDL) license numbers, expiration dates, and statuses.
- **Product & Samples**: Product names, brands, indications, batch numbers, and expiration dates for detailed products, samples, and marketing items.