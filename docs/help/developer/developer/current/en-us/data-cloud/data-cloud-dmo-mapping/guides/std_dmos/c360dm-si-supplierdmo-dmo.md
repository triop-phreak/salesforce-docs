---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20258b16edff7e8de54c4702861f613a3080318c5607f7723303df887c25ccdc
title: Supplier DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-supplierdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-supplierdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67bc00ffb22ce278d370d43ab68216a24a4c8c6bc3b70521ab31505e87f686c4
products:
  - Data 360
---
# Supplier DMO

Represents information about a supplier that provides products or services to a company.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `Supplier_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [CageCode](#cagecode)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompanyRelationshipType](#companyrelationshiptype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DunsNumber](#dunsnumber)
- [Id](#id)
- [IndustryName](#industryname)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_Id](#kq_id)
- [Region](#region)
- [SupplierName](#suppliername)
- [UniqueEntityIdentifier](#uniqueentityidentifier)
- [Website](#website)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The account that represents the supplier.

### CageCode

- **Field API Name:** `CageCode__c`
- **Data Type:** TEXT
- **Description:** Commercial and Government Entity (CAGE) code, a five-character alphanumeric identifier issued by the US and NATO (NCAGE). Widely used to identify suppliers in the defense supply chain.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompanyRelationshipType

- **Field API Name:** `CompanyRelationshipType__c`
- **Data Type:** TEXT
- **Description:** The type of relationship between the supplier and the company.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** A description of the supplier.

### DunsNumber

- **Field API Name:** `DunsNumber__c`
- **Data Type:** TEXT
- **Description:** Legacy nine-digit Data Universal Numbering System identifier issued by Dun & Bradstreet. Replaced by the Unique Entity Identifier for US federal contracting but still used as a key in many commercial and third-party datasets.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the supplier record.

### IndustryName

- **Field API Name:** `IndustryName__c`
- **Data Type:** TEXT
- **Description:** Industry classification of the supplier, such as a NAICS, SIC, or ISIC code or name. Used for industry benchmarking and risk comparison.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Region

- **Field API Name:** `Region__c`
- **Data Type:** TEXT
- **Description:** Geographic region of the supplier, used for regional risk segmentation and supplier-base analysis.

### SupplierName

- **Field API Name:** `SupplierName__c`
- **Data Type:** TEXT
- **Description:** The name of the supplier record.

### UniqueEntityIdentifier

- **Field API Name:** `UniqueEntityIdentifier__c`
- **Data Type:** TEXT
- **Description:** Primary entity registration identifier, a 12-character alphanumeric value used to look up an entity in regulatory databases. Replaced the legacy DUNS Number for US federal contracting in April 2022.

### Website

- **Field API Name:** `Website__c`
- **Data Type:** URL
- **Description:** Corporate website URL for the supplier.
