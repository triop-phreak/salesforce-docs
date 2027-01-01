---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96c4411b20af5aa7679b16460ef6a3e9e43cbcfb153700bba7d220ecef050abc
title: Flow for Channel Revenue Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/channel-revenue-management/channel-partner-inventory-tracking/chrm-meta-flow-api.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/chrm-meta-flow-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 776178e052530bd055bd09515d5f5aa698970d597119e0b11aec17331e85a28e
products:
  - Sales Cloud
---

# Flow for Channel Revenue Management

Represents the metadata associated with a flow. With Flow, you can create an application that navigates users through a series of screens to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Channel Revenue Management exposes additional actionType values for the FlowActionCall Metadata type. For more information on Flow and FlowActionCall Metadata Type, see [Flow](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_visual_workflow.htm).

### actionType

-   **Field Type**: InvocableActionType (enumeration of type string)
-   **Description**: Required. The action type. Additional valid values only for Channel Revenue Management include:

    -   `adjustPartnerInvShipAndDebit`— Adjusts the point of sale during ship and debit claim processing to a different partner unsold inventory. Available in API version 64.0 and later.
    -   `adjustPartnerUnsoldInventory`— Adjusts the partner unsold inventory quantities and prices. Available in API version 64.0 and later.

