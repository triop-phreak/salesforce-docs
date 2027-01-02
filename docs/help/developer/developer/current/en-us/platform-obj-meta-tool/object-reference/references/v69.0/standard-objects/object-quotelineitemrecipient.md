---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2b74ff8e5a100a9cba90cce18699323b1790e107929ce695852d9d292dd6202
title: QuoteLineItemRecipient
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-quotelineitemrecipient.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quotelineitemrecipient.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04cfa7f81a91452b7e2eefdc959e32e1ef0e72ab2d5bb5f3be1ce294f00217df
products:
  - Salesforce Platform
---
# QuoteLineItemRecipient

Represents a site, employee, or other entity for which services are being quoted. This could include details such as the recipient's name, contact information, associated site or location, and any specific requirements or preferences for the quoted services.

## Version

Introduced in API version 62.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### BroadbandConnectionType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name of the broadband connection that's available at the address.

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### MaxDownloadSpeed

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The maximum download speed available at the address.

### MaxUploadSpeed

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The maximum upload speed available at the address.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the customer's site or location.

### QuoteId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The quote associated with the recipient.

This field is a relationship field.

Quote (the master object)
- **Relationship name:** Quote
- **Relationship type:** masterdetail
- **Refers to:** [Quote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quote.html)

### RecipientType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies the type of recipient of the service.
- **Possible values:**
  - **Location** (default)
  - **Subscriber**
- **Default value:** Location

### ServiceAddrValidationDate

- **Type:** dateTime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the address was validated.

### Service Account

- **Type:** entityid
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Reference to the Account Entity where the product is used, serviced, or installed.

### ServiceAddrValidationMsg

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The message sent after the validation of the address.

### ServiceAddrValidationResult

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies the status of the address validation.
- **Possible values:**
  - **Fail**
  - **Partial Success**
  - **Success** (default)
- **Default value:** Success

### ServiceAddress

- **Type:** address
- **Properties:** Filter
- **Description:** The address where the recipient receives the service.

### ServiceCity

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The city where the recipient receives the service.

### ServiceCountry

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The country where the recipient receives the service.

### ServiceGeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies the accuracy level of the geocoded address coordinates.
- **Possible values:**
  - **Address**
  - **Block**
  - **City**
  - **County**
  - **ExtendedZip** — Extended Zip
  - **NearAddress** — Near Address
  - **Neighborhood**
  - **State**
  - **Street**
  - **Unknown**
  - **Zip**

### ServiceLatitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The latitude of the location where the recipient receives the service.

### ServiceLongitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The longitude of the location where the recipient receives the service.

### ServicePostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The postal code of the address.

### ServiceState

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The state where the recipient receives the service.

### ServiceStreet

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The street where the recipient receives the service.

### ServiceabilityCheckDate

- **Type:** dateTime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the serviceability check was done.

### ServiceabilityData

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The information about serviciability, such as broadband connection, download, and upload speeds available at the address.

### SiteName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name of the customer's site or location.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [QuoteLineItemRecipientHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

