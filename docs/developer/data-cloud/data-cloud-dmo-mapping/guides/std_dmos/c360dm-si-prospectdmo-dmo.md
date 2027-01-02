---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f250e09ac498a6331fb12e2fc15470be3dd7b506bcdf0a27cbb9460ef786197c
title: Prospect DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-prospectdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-prospectdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf6e4fcca24a38463f9750a3d3a156eaa19bcba8da34164bea02ffb0b66d18d4
products:
  - Data 360
---
# Prospect DMO

## Object Properties

**Object API Name:** `ssot__Prospect__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ContactPointAddressId** has a FOREIGNKEY relationship with the [Contact Point Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointaddressdmo-dmo.md) `Id` field.
- **ContactPointEmailId** has a FOREIGNKEY relationship with the [Contact Point Email DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointemaildmo-dmo.md) `Id` field.
- **ContactPointPhoneId** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **ConvertedAccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **ConvertedOpportunityId** has a FOREIGNKEY relationship with the [Opportunity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitydmo-dmo.md) `Id` field.
- **ConvertedAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AnnualRevenueAmount](#annualrevenueamount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompanyName](#companyname)
- [ContactPointAddressId](#contactpointaddressid)
- [ContactPointEmailId](#contactpointemailid)
- [ContactPointPhoneId](#contactpointphoneid)
- [ConvertedAccountContactId](#convertedaccountcontactid)
- [ConvertedAccountId](#convertedaccountid)
- [ConvertedDateTime](#converteddatetime)
- [ConvertedLeadId](#convertedleadid)
- [ConvertedOpportunityId](#convertedopportunityid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EmployeeCount](#employeecount)
- [Id](#id)
- [IndividualId](#individualid)
- [Industry](#industry)
- [InternalOrganizationId](#internalorganizationid)
- [IsConverted](#isconverted)
- [KQ_ContactPointAddressId](#kq_contactpointaddressid)
- [KQ_ContactPointEmailId](#kq_contactpointemailid)
- [KQ_ContactPointPhoneId](#kq_contactpointphoneid)
- [KQ_ConvertedAccountContactId](#kq_convertedaccountcontactid)
- [KQ_ConvertedAccountId](#kq_convertedaccountid)
- [KQ_ConvertedOpportunityId](#kq_convertedopportunityid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [LeadSource](#leadsource)
- [ProspectStatus](#prospectstatus)

### AnnualRevenueAmount

- **Field API Name:** `ssot__AnnualRevenueAmount__c`
- **Data Type:** DOUBLE
- **Description:** A monetary value representing the yearly revenue for the prospect's company.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompanyName

- **Field API Name:** `ssot__CompanyName__c`
- **Data Type:** TEXT
- **Description:** The prospect's company name.

### ContactPointAddressId

- **Field API Name:** `ssot__ContactPointAddressId__c`
- **Data Type:** TEXT
- **Description:** Mailing address for a party. For example, 123 Main St, Big City, CA12345, USA.

### ContactPointEmailId

- **Field API Name:** `ssot__ContactPointEmailId__c`
- **Data Type:** TEXT
- **Description:** Email address for a party. For example, email info@northerntrailoutfitters.com.

### ContactPointPhoneId

- **Field API Name:** `ssot__ContactPointPhoneId__c`
- **Data Type:** TEXT
- **Description:** Phone number for a party. For example, phone 123-4567.

### ConvertedAccountContactId

- **Field API Name:** `ssot__ConvertedAccountContactId__c`
- **Data Type:** TEXT
- **Description:** The Account Contact created when the lead was converted.

### ConvertedAccountId

- **Field API Name:** `ssot__ConvertedAccountId__c`
- **Data Type:** TEXT
- **Description:** Object reference ID that points to the account into which the prospect converted.

### ConvertedDateTime

- **Field API Name:** `ssot__ConvertedDateTime__c`
- **Data Type:** DATETIME
- **Description:** the date when the prospect converted to a Lead, Contact or Opportunity.

### ConvertedLeadId

- **Field API Name:** `ssot__ConvertedLeadId__c`
- **Data Type:** TEXT
- **Description:** Object reference ID that points to the lead into which the prospect was converted.

### ConvertedOpportunityId

- **Field API Name:** `ssot__ConvertedOpportunityId__c`
- **Data Type:** TEXT
- **Description:** Object reference ID that points to the opportunity into which the prospect was converted.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The prospect’s description.

### EmployeeCount

- **Field API Name:** `ssot__EmployeeCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of people employed by the prospect's company.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Prospect record. Maximum size is 15 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** Required. The unique identifier for the related Individual record. Maximum size is 15 characters.

### Industry

- **Field API Name:** `ssot__Industry__c`
- **Data Type:** TEXT
- **Description:** Primary business of the prospect’s company.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsConverted

- **Field API Name:** `ssot__IsConverted__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the prospect was converted (true) or not (false). Label isConverted.

### KQ_ContactPointAddressId

- **Field API Name:** `KQ_ContactPointAddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactPointAddressId

### KQ_ContactPointEmailId

- **Field API Name:** `KQ_ContactPointEmailId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactPointEmailId

### KQ_ContactPointPhoneId

- **Field API Name:** `KQ_ContactPointPhoneId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactPointPhoneId

### KQ_ConvertedAccountContactId

- **Field API Name:** `KQ_ConvertedAccountContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConvertedAccountContactId

### KQ_ConvertedAccountId

- **Field API Name:** `KQ_ConvertedAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConvertedAccountId

### KQ_ConvertedOpportunityId

- **Field API Name:** `KQ_ConvertedOpportunityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConvertedOpportunityId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### LeadSource

- **Field API Name:** `ssot__LeadSource__c`
- **Data Type:** TEXT
- **Description:** The origin or source of the lead.

### ProspectStatus

- **Field API Name:** `ssot__ProspectStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the prospect.
