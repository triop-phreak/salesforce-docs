---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7ba2ff9caf68a8284261538bd80012959a7fffa5da76fcd506f7a1657e3a11d
title: Consent Management Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_consent_management_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23a5aa79ede0ea2310a93afcffddb3ddff6058c81453baf31e83c0da5577e211
description: Consent Management uses these objects to capture and store a healthcare professional's communication preferences and the proof behind each consent.
products:
  - Life Sciences
release: "264"
---
# Consent Management Data Model

Consent Management uses these objects to capture and store a healthcare professional's communication preferences and the proof behind each consent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

The Communication Subscription Consent record is the center of the consent data model. Each consent record requires a consent giver, a contact point, and a communication subscription channel type, and it links to a compliance snapshot that captures each save. Here's the list of objects used to manage consent.

 
| Object | Purpose |
| --- | --- |
| Communication Subscription Consent | Stores a healthcare professional's opt-in or opt-out status for a specific combination of communication subscription channel type and contact point. |
| Communication Subscription Consent Compliance Snapshot | Captures a point-in-time record of each consent save and links the consent record to its proof records. A snapshot is created every time consent is saved. |
| Communication Subscription Channel Type | Pairs a communication subscription with an engagement channel. In Consent Management, consent is always saved against this combination, not against a channel alone. |
| Contact Point | The email, phone, address, or social contact point that the consent applies to. The engagement channel type's contact point type determines which contact points are available. |
| Data Use Purpose | Associates a product with a communication subscription. |
| Digital Signature | Stores a signature captured in the mobile app. Linked to the compliance snapshot. |
| Content Document | Stores a file attached as proof of consent. Linked to the compliance snapshot through a Content Document Link record. |

## Consent Giver

A consent giver can be an account, contact, user, or individual. In Life Sciences Cloud, the consent giver is an account, even when consent is captured from a healthcare professional. The consent record and its compliance snapshot always reference the same consent giver.