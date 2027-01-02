---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7292c9d97ea3f9e07554ae7ab4ace276b9b8a95576042c58a63f3625e7e9b28a
title: PartyIndicatorResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/life-sciences/sforce-api-objects-partyindicatorresult.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-partyindicatorresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d101f3aef82e65fe3ee1356f0e7845e79b62477aa7f9a3ee237f7f845323d86e
products:
  - Life Sciences
---

# PartyIndicatorResult

Represents information about a party for which the indicator result is calculated. This object is available in API version 62.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available in products where the Health Cloud Foundation (for Health Cloud) or Health Cloud Starter (for Life Sciences Cloud), and Patient Program Outcome Management permission sets are assigned to users.

## Fields

### CareProgramEnrolleeId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The ID of the care program enrollee record associated with the party indicator result.

  This field is a relationship field.

- **Relationship Name**: CareProgramEnrollee
- **Refers To**: CareProgramEnrollee

### IndicatorResultId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the indicator result record associated with the party.

  This field is a relationship field.

- **Relationship Name**: IndicatorResult
- **Refers To**: IndicatorResult

### MeasurementDate

- **Type**: date
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The date when the party indicator result is measured.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the party indicator result.

### PartyId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The object for which the indicator result is calculated.

  This field is a relationship field.

- **Relationship Name**: Party
- **Refers To**: CareProgramEnrollee

### ResultValue

- **Type**: double
- **Properties**: Create, Filter, Sort, Update
- **Description**: The result value that's used to score the party.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PartyIndicatorResultFeed](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/healthcare-api/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [PartyIndicatorResultHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [PartyIndicatorResultShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
