---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d75167517e81077451094d94030a2587ad8495d7d8e1b07bed1b58baf30d961
title: AuthorizedInsuranceLine
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-authorizedinsuranceline.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-authorizedinsuranceline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b4bad1264aa6de0fd4ef097ee5315653fb5cee8811bb325fdc8cd7f605f098a
products:
  - Financial Services
---

# AuthorizedInsuranceLine

Represents the insurance lines that an insurance company is authorized to sell. This object is available in API version 48.0 and later.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### Country

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The country where the insurance company can sell this insurance line.

### InsuranceLine

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The insurance line that the insurance company is authorized to sell.
- **Possible values**:

  - `Disability`
  - `Life`
  - `Property`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### LegalEntityId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Legal entity ID of the insurance company that this authorization has been issued to.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: An auto-number identifier for the insurance line.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the record owner.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [AuthorizedInsuranceLineChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object in API version 62.0 and later.

- [AuthorizedInsuranceLineFeed](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [AuthorizedInsuranceLineHistory](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [AuthorizedInsuranceLineSharingRule](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [AuthorizedInsuranceLineShare](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
