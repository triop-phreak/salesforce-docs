---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b560dad67a24b2cb723286e94f606e154f82e90c1340a861ff401b7eb01d40b
title: Publication Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-publicationproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-publicationproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4864f6234180523b29999df3c3deefcf95bb06bab2806666ef932f1abaddbe8
products:
  - Data 360
---
# Publication Product DMO

Represents a Publication Product record. Associates a publication with a related product.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `std__PublicationProductDmo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ReferenceProductId** has a FOREIGNKEY relationship with the [Life Science Marketable Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-lifesciencemarketableproductdmo-dmo.md) `Id` field.
- **ReferenceProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **PublicationId** has a FOREIGNKEY relationship with the [Publication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-publicationdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [PublicationId](#publicationid)
- [PublicationProductName](#publicationproductname)
- [ReferenceProductId](#referenceproductid)
- [ReferenceProductObject](#referenceproductobject)

### cdp_sys_record_currency

- **Field API Name:** `std__cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `std__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `std__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `std__Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `std__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PublicationId

- **Field API Name:** `std__PublicationId__c`
- **Data Type:** TEXT
- **Description:** The publication associated with the publication product.

### PublicationProductName

- **Field API Name:** `std__PublicationProductName__c`
- **Data Type:** TEXT
- **Description:** The name of the publication product.

### ReferenceProductId

- **Field API Name:** `std__ReferenceProductId__c`
- **Data Type:** TEXT
- **Description:** The product related to the publication product.

### ReferenceProductObject

- **Field API Name:** `std__ReferenceProductObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the reference product object.
