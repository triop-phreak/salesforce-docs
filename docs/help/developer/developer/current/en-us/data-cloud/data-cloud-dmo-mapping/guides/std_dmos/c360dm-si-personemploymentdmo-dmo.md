---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce33a68207bee351f0788faf9937f76cd577c74e41e4bb2ebe56073409f6791e
title: Person Employment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-personemploymentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personemploymentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4e2d7a9f51f79ed7f03f3d629c738a78d756bd4e4c530fe69977b72516cf06e
products:
  - Data 360
---
# Person Employment DMO

## Object Properties

**Object API Name:** `ssot__PersonEmployment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **EmployerContactPointAddressId** has a FOREIGNKEY relationship with the [Contact Point Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointaddressdmo-dmo.md) `Id` field.
- **AccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **EmployerStateProvinceId** has a FOREIGNKEY relationship with the [State Province DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stateprovincedmo-dmo.md) `Id` field.


## Fields

- [AccountContactId](#accountcontactid)
- [AnnualIncome](#annualincome)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DescriptionText](#descriptiontext)
- [EmployerAddressLine1](#employeraddressline1)
- [EmployerAddressLine2](#employeraddressline2)
- [EmployerAddressLine3](#employeraddressline3)
- [EmployerAddressLine4](#employeraddressline4)
- [EmployerCityName](#employercityname)
- [EmployerContactPointAddressId](#employercontactpointaddressid)
- [EmployerCountry](#employercountry)
- [EmployerName](#employername)
- [EmployerPhoneNumber](#employerphonenumber)
- [EmployerPostalCodeText](#employerpostalcodetext)
- [EmployerStateProvinceId](#employerstateprovinceid)
- [EmploymentStatus](#employmentstatus)
- [EmploymentType](#employmenttype)
- [EndDate](#enddate)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountContactId](#kq_accountcontactid)
- [KQ_EmployerContactPointAddressId](#kq_employercontactpointaddressid)
- [KQ_EmployerStateProvinceId](#kq_employerstateprovinceid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [OccupationText](#occupationtext)
- [PositionText](#positiontext)
- [StartDate](#startdate)
- [VerificationDate](#verificationdate)
- [VerificationStatus](#verificationstatus)

### AccountContactId

- **Field API Name:** `ssot__AccountContactId__c`
- **Data Type:** TEXT
- **Description:** The Account associated with the Person Employment.

### AnnualIncome

- **Field API Name:** `ssot__AnnualIncome__c`
- **Data Type:** DOUBLE
- **Description:** How much money was made for this employment.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DescriptionText

- **Field API Name:** `ssot__DescriptionText__c`
- **Data Type:** TEXT
- **Description:** The description of the employment.

### EmployerAddressLine1

- **Field API Name:** `ssot__EmployerAddressLine1__c`
- **Data Type:** TEXT
- **Description:** First line of address. For example, street number and street name.

### EmployerAddressLine2

- **Field API Name:** `ssot__EmployerAddressLine2__c`
- **Data Type:** TEXT
- **Description:** Second line of an address. For example, building or suite number.

### EmployerAddressLine3

- **Field API Name:** `ssot__EmployerAddressLine3__c`
- **Data Type:** TEXT
- **Description:** Third line of an address.

### EmployerAddressLine4

- **Field API Name:** `ssot__EmployerAddressLine4__c`
- **Data Type:** TEXT
- **Description:** Forth line of an address.

### EmployerCityName

- **Field API Name:** `ssot__EmployerCityName__c`
- **Data Type:** TEXT
- **Description:** Free text name of the city, town or village.

### EmployerContactPointAddressId

- **Field API Name:** `ssot__EmployerContactPointAddressId__c`
- **Data Type:** TEXT
- **Description:** Optional reference to the address of employer.

### EmployerCountry

- **Field API Name:** `ssot__EmployerCountry__c`
- **Data Type:** TEXT
- **Description:** The country the address is located in.

### EmployerName

- **Field API Name:** `ssot__EmployerName__c`
- **Data Type:** TEXT
- **Description:** Required. The name of the employer for the person employment. Maximum size is 255 characters.

### EmployerPhoneNumber

- **Field API Name:** `ssot__EmployerPhoneNumber__c`
- **Data Type:** TEXT
- **Description:** Phone number to employer.

### EmployerPostalCodeText

- **Field API Name:** `ssot__EmployerPostalCodeText__c`
- **Data Type:** TEXT
- **Description:** Free text value of postal code.

### EmployerStateProvinceId

- **Field API Name:** `ssot__EmployerStateProvinceId__c`
- **Data Type:** TEXT
- **Description:** The state the address is located in.

### EmploymentStatus

- **Field API Name:** `ssot__EmploymentStatus__c`
- **Data Type:** TEXT
- **Description:** Status of this employment. For example, student, part time, employed, unemployed, retired.

### EmploymentType

- **Field API Name:** `ssot__EmploymentType__c`
- **Data Type:** TEXT
- **Description:** The type of employment. Example values include Contact, Part-Time, and Full-Time.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** Date employment ended.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PersonEmployment record. Maximum size is 36 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** Reference to party that has this employment.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountContactId

- **Field API Name:** `KQ_AccountContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountContactId

### KQ_EmployerContactPointAddressId

- **Field API Name:** `KQ_EmployerContactPointAddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EmployerContactPointAddressId

### KQ_EmployerStateProvinceId

- **Field API Name:** `KQ_EmployerStateProvinceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EmployerStateProvinceId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### OccupationText

- **Field API Name:** `ssot__OccupationText__c`
- **Data Type:** TEXT
- **Description:** What type of occupation was the job for.

### PositionText

- **Field API Name:** `ssot__PositionText__c`
- **Data Type:** TEXT
- **Description:** What position was held for this employment.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** Date employment started.

### VerificationDate

- **Field API Name:** `ssot__VerificationDate__c`
- **Data Type:** DATEONLY
- **Description:** The date of verification of the employment.

### VerificationStatus

- **Field API Name:** `ssot__VerificationStatus__c`
- **Data Type:** TEXT
- **Description:** The status of verification of the employment.
