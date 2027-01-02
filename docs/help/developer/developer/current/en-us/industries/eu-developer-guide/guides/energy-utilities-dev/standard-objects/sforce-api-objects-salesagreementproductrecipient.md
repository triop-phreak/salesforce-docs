---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1b20e7ba60d14654acd86548b6b357f7f7bb7726e9cd381134c63b73917efb4
title: SalesAgreementProductRecipient
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-salesagreementproductrecipient.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-salesagreementproductrecipient.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 065a4cd6a6087b55feac110b6d3766f839d2f4de33da79216d016771864beb34
products:
  - Energy and Utilities
---

# SalesAgreementProductRecipient

Each row represents a service site or location that receives products or services under a sales agreement product. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ClonedFromRecipientId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: The original sales agreement product recipient that this recipient was cloned from. Salesforce sets this value when a sales agreement is cloned with its related records.

This field is a relationship field.

- **Relationship Name**: ClonedFromRecipient
- **Refers To**: SalesAgreementProductRecipient

### DistributionArea

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the distribution area where service is available for the site.

Possible values are:

- `BirHigh366E`
- `BirHigh366G`
- `CovHigh365G`
- `CovMed365E`
- `EdHigh287E`
- `EdHigh287G`
- `ExeHigh187E`
- `ExeMed187G`
- `GlaMed288E`
- `GlaMed288G`
- `LOND, DERBY`—LOND,DERBY
- `LonHigh909G`
- `LonMed909E`
- `NewcHigh367E`
- `SouHigh188E`
- `SouMed188G`

### EstimatedConsumption

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The estimated monthly consumption in units for the product or service delivered at the service point.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The last reference date of the sales agreement product recipient.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The last view date of the sales agreement product recipient.

### LocationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the customer's location to install or deliver the product or service.

This field is a relationship field.

- **Relationship Name**: Location
- **Refers To**: Location

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the sales agreement product recipient.

### RecipientType

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the type of recipient for the sales agreement product.

Possible values are:

- `Location`
- `Site`
- `Subscriber`

The default value is `Location`.

### SalesAgreementId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The sales agreement associated with the sales agreement product recipient.

This field is a relationship field.

- **Relationship Name**: SalesAgreement
- **Relationship Type**: Master-detail
- **Refers To**: SalesAgreement (the master object)

### ServiceAddress

- **Type**: address
- **Properties**: Filter
- **Description**: The address where the recipient receives the service.

### ServiceCity

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The city where the recipient receives the service.

### ServiceCountry

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The country where the recipient receives the service.

### ServiceGeocodeAccuracy

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The geo code where the recipient receives the service.

Possible values are:

- `Address`
- `Block`
- `City`
- `County`
- `ExtendedZip`—Extended Zip
- `NearAddress`—Near Address
- `Neighborhood`
- `State`
- `Street`
- `Unknown`
- `Zip`

### ServiceLatitude

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The latitude where the recipient receives the service.

### ServiceLongitude

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The longitude where the recipient receives the service.

### ServicePointId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The service point associated with the sales agreement product recipient to deliver the service.

This field is a relationship field.

- **Relationship Name**: ServicePoint
- **Refers To**: ServicePoint

### ServicePointMarketIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The market identifier assigned to the service point by an external system.

### ServicePostalCode

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The postal code where the recipient receives the service.

### ServiceState

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The state where the recipient receives the service.

### ServiceStreet

- **Type**: textarea
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The street where the recipient receives the service.

### ServiceType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the type of service delivered at the site.

Possible values are:

- `Electricity`
- `Energy`
- `Gas`
- `Water`

### UnitOfMeasureId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The unit of measure used to quantify and price the product or service for the recipient.

This field is a relationship field.

- **Relationship Name**: UnitOfMeasure
- **Refers To**: UnitOfMeasure
