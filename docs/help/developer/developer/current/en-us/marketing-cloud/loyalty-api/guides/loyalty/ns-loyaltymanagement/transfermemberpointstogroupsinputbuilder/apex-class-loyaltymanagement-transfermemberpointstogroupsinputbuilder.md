---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3253481118a5f88ca75350ce0f6ed87e34e902db4e13215fce87ddf9aad5e03f
title: TransferMemberPointsToGroupsInputBuilder Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/ns-loyaltymanagement/transfermemberpointstogroupsinputbuilder/apex-class-loyaltymanagement-transfermemberpointstogroupsinputbuilder.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/apex-class-loyaltymanagement-transfermemberpointstogroupsinputbuilder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a36cc6cda9acb2a55fff8902e9e4f7abe80d41e757b89bf1d5af588db436bb4
products:
  - Loyalty Management
---

# TransferMemberPointsToGroupsInputBuilder Class

Contains methods to build an instance of the `LoyaltyManagement.TransferMemberPointsToGroupsInput` class.

## Namespace

[LoyaltyManagement](https://developer.salesforce.com/docs/marketing/loyalty-api/apex-namespace-loyaltymanagement.md)

-   **[TransferMemberPointsToGroupsInputBuilder Methods](#transfermemberpointstogroupsinputbuilder-methods)**  


## TransferMemberPointsToGroupsInputBuilder Methods

The following are methods for `TransferMemberPointsToGroupsInputBuilder`.

-   **[build()](#build)**  


    Returns an instance of the `LoyaltyManagement.TransferMemberPointsToGroupsInput` object.

-   **[setJournalId(journalId)](#setjournalidjournalid)**  


    Represents the transaction journal that is used to transfer points to groups. This is a required field.


### `build()`

Returns an instance of the `LoyaltyManagement.TransferMemberPointsToGroupsInput` object.

#### Signature

`public LoyaltyManagement.TransferMemberPointsToGroupsInput build()`



#### Return Value

Type: [LoyaltyManagement.TransferMemberPointsToGroupsInput](https://developer.salesforce.com/docs/marketing/loyalty-api/transfermemberpointstogroupsinput/apex-class-loyaltymanagement-transfermemberpointstogroupsinput.md#transfermemberpointstogroupsinput-class)

### `setJournalId(journalId)`

Represents the transaction journal that is used to transfer points to groups. This is a required field.

#### Signature

`public LoyaltyManagement.TransferMemberPointsToGroupsInputBuilder setJournalId(String journalId)`



#### Parameters

**_journalId_**

Type: String

The transaction journal must be associated with either an Individual or a Corporate type member. The points are transferred to the member’s associated groups.

#### Return Value

Type: [LoyaltyManagement.TransferMemberPointsToGroupsInputBuilder](#transfermemberpointstogroupsinputbuilder-class)

