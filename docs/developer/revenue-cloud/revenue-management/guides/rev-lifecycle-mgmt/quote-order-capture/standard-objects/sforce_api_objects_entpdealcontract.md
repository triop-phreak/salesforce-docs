---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88674f57c01bf52664d87e9d6189510f2b3c9d3750dcf27960f9c43a5802d2e3
title: EntpDealContract
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/standard-objects/sforce_api_objects_entpdealcontract.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce_api_objects_entpdealcontract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3aafdcda2f8fdf801086967b3b546ab089f11817d5d753de60cf4144eb2033dc
products:
  - Revenue Cloud
---

# EntpDealContract

Represents the link between an enterprise deal and a contract that applies to it. Use this object to associate a contract, such as a master service agreement or a governing price agreement, with an enterprise deal.

## Version

This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

The Enterprise Deals feature is available only in orgs where Salesforce has turned it on. This object isn’t available in other orgs.

## Fields

### ContractId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the contract that applies to the enterprise deal. This field is a relationship field.
-   **Relationship Name**: Contract
-   **Refers To**: Contract

### Contract_Type__c

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The type of contract. A master service agreement is the overall contract between the parties. A governing price agreement sets the pricing terms for the deal.
-   **Possible values**:

    -   `Governing Price Agreement`
    -   `Master Service Agreement`

### EntpDealId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the enterprise deal that the contract applies to. This field is a relationship field.
-   **Relationship Name**: EntpDeal
-   **Relationship Type**: Master-detail
-   **Refers To**: EntpDeal (the master object)

