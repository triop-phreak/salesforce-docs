---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc74c3c078791738323266704f706b9b67d2d309a781337c2ff21f7d834459e0
title: Set Up Record Access for Offers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/offers_set_up_record_access_for_offers.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.offers_set_up_record_access_for_offers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a33e0e34ab01e0a7e685862cd5730260a12959b6205960eb540ae5d4a454cc0b
description: Provide record access to users who run offer-related APIs. They require access to all records that the APIs return. The integration user runs these APIs to show offers and offer treatments on external systems. If your implementation requires users in Salesforce to run the APIs, the users also require access to offer and offer treatment records.
products:
  - Marketing
release: "264"
---
# Set Up Record Access for Offers

Provide record access to users who run offer-related APIs. They require access to all records that the APIs return. The integration user runs these APIs to show offers and offer treatments on external systems. If your implementation requires users in Salesforce to run the APIs, the users also require access to offer and offer treatment records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

To learn about how to provide record access to internal users, integration users, and Experience Cloud site users, see [Set Up Record Access for Your Users](https://help.salesforce.com/s/articleView?id=platform.users_manage_sharing.htm&language=en_US&type=5).

## Eligible Offers API

Provide read access to the records of these objects.

- Offer
- Offer Treatment

## Decisioning API

Provide read access to the records of these objects.

- Offer
- Offer Treatment