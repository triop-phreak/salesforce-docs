---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e180ac7ee41fcbe0601095ae40385f2e0fd09107a3812b394f42714178cb23a
title: TerritoryAcctProdMsgScore
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-territoryacctprodmsgscore.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-territoryacctprodmsgscore.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae9d861ef567b211c0d1450fee90d555dd30a3ee65eb41de9f485ad8d97899b1
products:
  - Life Sciences
---

# TerritoryAcctProdMsgScore

Stores the intelligent product message score on the territory accounts to identify the most relevant message to deliver in their visits. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the account associated with the territory account product message score.

  This field is a relationship field.

- **Relationship Name**: Account
- **Refers To**: Account

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The auto generated name of the territory account product message score record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the owner of the territory account product message score record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ProductGuidanceId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The information displayed in the product messages that can assist or guide users when working with the product.

  This field is a relationship field.

- **Relationship Name**: ProductGuidance
- **Refers To**: ProductGuidance

### ProductId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The product associated with the territory account product message score.

  This field is a polymorphic relationship field.

- **Relationship Name**: Product
- **Refers To**: LifeSciMarketableProduct, Product2

### Rank

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The final rank of the product message calculated using the associated account and territory.

### ScoreExplainabilityInfo

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The details of the various metrics used to evaluate the territory account product message score.

### ScoreOriginName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the external calculation agent used by the user to calculate the territory account product message score based on various metrics.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The identifier of the record in the source system.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the system from which data is loaded into the object.

### TerritoryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The territory associated with the territory account product message score.

  This field is a relationship field.

- **Relationship Name**: Territory
- **Refers To**: Territory2

### TotalScore

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The final score of the product message calculated by the external using the associated account and territory.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [TerritoryAcctProdMsgScoreChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [TerritoryAcctProdMsgScoreFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [TerritoryAcctProdMsgScoreHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [TerritoryAcctProdMsgScoreShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
