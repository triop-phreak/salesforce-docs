---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e022ae6593afc299031dc88c740e9abbb7b99d23a379fc81fd81c10111250b0
title: OutreachSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/standard-objects/npc-fundraising-api-objects-outreachsummary.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/npc-fundraising-api-objects-outreachsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14c435309812be6f15461b4b3951966a62dca68a0645ff1e5075c8c5e82ece0f
products:
  - Nonprofit
---

# OutreachSummary

Represents a summary of results of the outreach campaign. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Fundraising Access license is enabled and the Fundraising User system permission is assigned to users.

## Fields

### AverageGiftAmount

- **Type**: currency
- **Properties**: Filter, Sort
- **Description**: The average amount of all gifts in response to the related outreach source code or campaign. Data Processing Engine calculates this value by dividing the total gift transaction amount by the gift count. You can schedule this calculation to run on a regular basis.

### AverageOnetimeGiftAmount

- **Type**: currency
- **Properties**: Filter, Sort
- **Description**: The average amount of all one-time, non-recurring gifts in response to the related outreach source code or campaign. Data Processing Engine calculates this value by dividing the total one-time gift amount by the one-time donor count. You can schedule this calculation to run on a regular basis.

### AverageRecurringGiftAmount

- **Type**: currency
- **Properties**: Filter, Sort
- **Description**: The average amount of all recurring gifts in response to the related outreach source code or campaign. Data Processing Engine calculates this value by dividing the total recurring gift amount by the recurring donor count. You can schedule this calculation to run on a regular basis.

### CampaignId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The campaign associated with this outreach gift summary. You can associate one campaign with an outreach summary.

  This field is a relationship field.

- **Relationship Name**: Campaign
- **Relationship Type**: Lookup
- **Refers To**: Campaign

### DonorCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of unique donors in response to the related outreach source code or campaign. Data Processing Engine calculates this value by counting the unique donors with paid transactions. You can schedule this calculation to run on a regular basis.

### GiftCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of gifts in response to the related outreach source code or campaign. Data Processing Engine calculates this value by counting the paid gift transactions related to the campaign or source code. You can schedule this calculation to run on a regular basis.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The auto-numbered name that uniquely identifies the outreach summary.

### OnetimeDonorCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of contacts who gave a one-time, non-recurring donation in response to the related outreach source code or campaign. Data Processing Engine calculates this value by counting the unique donors with related gift transactions that are paid and not associated with a gift commitment. You can schedule this calculation to run on a regular basis.

### OutreachSourceCodeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The outreach source code associated with this outreach gift summary. You can associate one outreach source code with an outreach summary.

  This field is a relationship field.

- **Relationship Name**: OutreachSourceCode
- **Relationship Type**: Lookup
- **Refers To**: OutreachSourceCode

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner of this object.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### RecurringDonorCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of contacts who gave a recurring donation in response to the related outreach source code or campaign. Data Processing Engine calculates this value by counting the unique donors for gift transactions that are paid and related to recurring gift commitments. You can schedule this calculation to run on a regular basis.

### ResponseRate

- **Type**: percent
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The percentage of responses received from donors to the related outreach source code or campaign. Data Processing Engine calculates this value by dividing the donor count by the audience count. You can schedule this calculation to run on a regular basis.

### TotalGiftTransactionAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total value of all paid gifts in response to the related outreach source code or campaign. Data Processing Engine calculates this value by adding the amounts of all paid gift transactions. You can schedule this calculation to run on a regular basis.

### TotalOnetimeGiftAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total value of all one-time gifts in response to the related outreach source code or campaign. Data Processing Engine calculates this value by adding the total amounts of all related paid gift transactions that aren't related to a gift commitment. You can schedule this calculation to run on a regular basis.

### TotalRecurringGiftAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total value of all recurring gifts in response to the related outreach source code or campaign. Data Processing Engine calculates this value by adding the total amounts of all paid gift transactions that are related to recurring gift commitments. You can schedule this calculation to run on a regular basis.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [OutreachSummaryFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [OutreachSummaryHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [OutreachSummaryShare](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
