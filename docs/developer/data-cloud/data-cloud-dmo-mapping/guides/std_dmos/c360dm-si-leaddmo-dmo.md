---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02c8aefaeb1e6b121854c5e235e56adf73418ec0a30ac52325da9ef2fd4086e6
title: Lead DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-leaddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-leaddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8d87f179e6faa7e8e98ae855d3a51336843f93a24c74975d00f2b3f6e6b8786
products:
  - Data 360
---
# Lead DMO

A person or company that showed interest in the company's products

## Object Properties

**Object API Name:** `ssot__Lead__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ConvertedToAccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **StateProvinceId** has a FOREIGNKEY relationship with the [State Province DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stateprovincedmo-dmo.md) `Id` field.
- **PartnerAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ConvertedToAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PartyId** has a FOREIGNKEY relationship with the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partydmo-dmo.md) `Id` field.
- **ContactPointEmailId** has a FOREIGNKEY relationship with the [Contact Point Email DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointemaildmo-dmo.md) `Id` field.
- **ContactAddressId** has a FOREIGNKEY relationship with the [Contact Point Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointaddressdmo-dmo.md) `Id` field.
- **FaxContactPhoneId** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.
- **ConvertedToOpportunityId** has a FOREIGNKEY relationship with the [Opportunity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitydmo-dmo.md) `Id` field.
- **PhoneContactPointId** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.
- **MobileContactPhoneId** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.


## Fields

- [AnnualRevenue](#annualrevenue)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [City](#city)
- [CompanyName](#companyname)
- [ContactAddressId](#contactaddressid)
- [ContactPointEmailId](#contactpointemailid)
- [ConvertedDate](#converteddate)
- [ConvertedDt](#converteddt)
- [ConvertedToAccountContactId](#convertedtoaccountcontactid)
- [ConvertedToAccountId](#convertedtoaccountid)
- [ConvertedToOpportunityId](#convertedtoopportunityid)
- [CountryId](#countryid)
- [CountryName](#countryname)
- [CreatedDate](#createddate)
- [CurrencyId](#currencyid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EmailBouncedDate](#emailbounceddate)
- [EmailBouncedReason](#emailbouncedreason)
- [EmployeeCount](#employeecount)
- [ExpressedInterestText](#expressedinteresttext)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [FaxContactPhoneId](#faxcontactphoneid)
- [GenderIdentity](#genderidentity)
- [GeoCodeAccuracy](#geocodeaccuracy)
- [GeocodeAccuracyType](#geocodeaccuracytype)
- [GeoCodeLatitude](#geocodelatitude)
- [GeoCodeLongitude](#geocodelongitude)
- [Id](#id)
- [IndustryId](#industryid)
- [InternalOrganizationId](#internalorganizationid)
- [IsConverted](#isconverted)
- [KQ_ContactAddressId](#kq_contactaddressid)
- [KQ_ContactPointEmailId](#kq_contactpointemailid)
- [KQ_ConvertedToAccountContactId](#kq_convertedtoaccountcontactid)
- [KQ_ConvertedToAccountId](#kq_convertedtoaccountid)
- [KQ_ConvertedToOpportunityId](#kq_convertedtoopportunityid)
- [KQ_FaxContactPhoneId](#kq_faxcontactphoneid)
- [KQ_Id](#kq_id)
- [KQ_MobileContactPhoneId](#kq_mobilecontactphoneid)
- [KQ_PartnerAccountId](#kq_partneraccountid)
- [KQ_PartyId](#kq_partyid)
- [KQ_PhoneContactPointId](#kq_phonecontactpointid)
- [KQ_StateProvinceId](#kq_stateprovinceid)
- [LastActivityDate](#lastactivitydate)
- [LastModifiedDate](#lastmodifieddate)
- [LeadRating](#leadrating)
- [LeadScore](#leadscore)
- [LeadSourceId](#leadsourceid)
- [LeadStatusId](#leadstatusid)
- [MobileContactPhoneId](#mobilecontactphoneid)
- [OwnerId](#ownerid)
- [PartnerAccountId](#partneraccountid)
- [PartyId](#partyid)
- [PartyRoleId](#partyroleid)
- [PersonName](#personname)
- [PhoneContactPointId](#phonecontactpointid)
- [PhotoURL](#photourl)
- [PostalCodeId](#postalcodeid)
- [PotentialValueAmt](#potentialvalueamt)
- [PromotionId](#promotionid)
- [PronounSet](#pronounset)
- [ReferredByContactId](#referredbycontactid)
- [ReferredByUserId](#referredbyuserid)
- [StateProvinceId](#stateprovinceid)
- [StateProvinceName](#stateprovincename)
- [StreetName](#streetname)
- [Title](#title)
- [Website](#website)

### AnnualRevenue

- **Field API Name:** `ssot__AnnualRevenue__c`
- **Data Type:** DOUBLE
- **Description:** The Annual revenue for the lead’s company.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### City

- **Field API Name:** `ssot__City__c`
- **Data Type:** TEXT
- **Description:** City for the lead’s address.

### CompanyName

- **Field API Name:** `ssot__CompanyName__c`
- **Data Type:** TEXT
- **Description:** Required. The lead’s company. If person account record types have been enabled, and if the value of Company is null, the lead converts to a person account. Maximum size is 255 characters.

### ContactAddressId

- **Field API Name:** `ssot__ContactAddressId__c`
- **Data Type:** TEXT
- **Description:** Reference to an address for the Lead.

### ContactPointEmailId

- **Field API Name:** `ssot__ContactPointEmailId__c`
- **Data Type:** TEXT
- **Description:** Email address for the lead.

### ConvertedDate

- **Field API Name:** `ssot__ConvertedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the converted date.

### ConvertedDt

- **Field API Name:** `ssot__ConvertedDt__c`
- **Data Type:** DATEONLY
- **Description:** Date and time when the lead was converted to an account, contact, or opportunity.

### ConvertedToAccountContactId

- **Field API Name:** `ssot__ConvertedToAccountContactId__c`
- **Data Type:** TEXT
- **Description:** Object reference ID that points to the contact into which the lead converted. This is a One to One (1:1) relationship field. Leads is the relationship name and Account Contact is the referenced object. Maximum size is 36 characters.

### ConvertedToAccountId

- **Field API Name:** `ssot__ConvertedToAccountId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ConvertedToOpportunityId

- **Field API Name:** `ssot__ConvertedToOpportunityId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CountryId

- **Field API Name:** `ssot__CountryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CountryName

- **Field API Name:** `ssot__CountryName__c`
- **Data Type:** TEXT
- **Description:** Country for the address of the lead.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### CurrencyId

- **Field API Name:** `ssot__CurrencyId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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
- **Description:** The lead’s description.

### EmailBouncedDate

- **Field API Name:** `ssot__EmailBouncedDate__c`
- **Data Type:** DATETIME
- **Description:** If bounce management is activated and an email sent to the lead bounced, the date and time of the bounce. Email bounce functionality isn't triggered by record updates, including updates to this field.

### EmailBouncedReason

- **Field API Name:** `ssot__EmailBouncedReason__c`
- **Data Type:** TEXT
- **Description:** If bounce management is activated and an email sent to the lead bounced, the reason for the bounce. Email bounce functionality isn't triggered by record updates, including updates to this field.

### EmployeeCount

- **Field API Name:** `ssot__EmployeeCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of employees working at organization for which the Lead was created.

### ExpressedInterestText

- **Field API Name:** `ssot__ExpressedInterestText__c`
- **Data Type:** TEXT
- **Description:** Text describing the product or service interest expressed by the lead.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FaxContactPhoneId

- **Field API Name:** `ssot__FaxContactPhoneId__c`
- **Data Type:** TEXT
- **Description:** Fax number for the lead.

### GenderIdentity

- **Field API Name:** `ssot__GenderIdentity__c`
- **Data Type:** TEXT
- **Description:** The lead’s internal experience of their gender, regardless of their designated sex at birth.

### GeoCodeAccuracy

- **Field API Name:** `ssot__GeoCodeAccuracy__c`
- **Data Type:** DOUBLE
- **Description:** Accuracy level of the geocode associated with the lead's address.

### GeocodeAccuracyType

- **Field API Name:** `ssot__GeocodeAccuracyType__c`
- **Data Type:** TEXT
- **Description:** Accuracy Type provides more information about a Place's Latitude & Longitude attributes.  For example, Zip/Postal Code means that the latitude and longitude indicate the point at the center of the ZIP or postal code area for an address.

### GeoCodeLatitude

- **Field API Name:** `ssot__GeoCodeLatitude__c`
- **Data Type:** DOUBLE
- **Description:** Used withLongitudeto specify the precise geolocation of an address. Acceptable values are numbers between –90 and 90 up to 15 decimal places.

### GeoCodeLongitude

- **Field API Name:** `ssot__GeoCodeLongitude__c`
- **Data Type:** DOUBLE
- **Description:** Used with Latitude to specify the precise geolocation of an address. Acceptable values are numbers between –180 and 180 up to 15 decimal places.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Lead record. Maximum size is 36 characters.

### IndustryId

- **Field API Name:** `ssot__IndustryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsConverted

- **Field API Name:** `ssot__IsConverted__c`
- **Data Type:** TEXT
- **Description:** Whether the lead was converted (true) or not (false). Label isConverted.

### KQ_ContactAddressId

- **Field API Name:** `KQ_ContactAddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactAddressId

### KQ_ContactPointEmailId

- **Field API Name:** `KQ_ContactPointEmailId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactPointEmailId

### KQ_ConvertedToAccountContactId

- **Field API Name:** `KQ_ConvertedToAccountContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConvertedToAccountContactId

### KQ_ConvertedToAccountId

- **Field API Name:** `KQ_ConvertedToAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConvertedToAccountId

### KQ_ConvertedToOpportunityId

- **Field API Name:** `KQ_ConvertedToOpportunityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConvertedToOpportunityId

### KQ_FaxContactPhoneId

- **Field API Name:** `KQ_FaxContactPhoneId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FaxContactPhoneId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MobileContactPhoneId

- **Field API Name:** `KQ_MobileContactPhoneId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MobileContactPhoneId

### KQ_PartnerAccountId

- **Field API Name:** `KQ_PartnerAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartnerAccountId

### KQ_PartyId

- **Field API Name:** `KQ_PartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyId

### KQ_PhoneContactPointId

- **Field API Name:** `KQ_PhoneContactPointId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PhoneContactPointId

### KQ_StateProvinceId

- **Field API Name:** `KQ_StateProvinceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StateProvinceId

### LastActivityDate

- **Field API Name:** `ssot__LastActivityDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last activity date.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### LeadRating

- **Field API Name:** `ssot__LeadRating__c`
- **Data Type:** TEXT
- **Description:** Rating of the lead.

### LeadScore

- **Field API Name:** `ssot__LeadScore__c`
- **Data Type:** DOUBLE
- **Description:** Score value assigned by Einstein logic. For example, 99 of 100.

### LeadSourceId

- **Field API Name:** `ssot__LeadSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LeadStatusId

- **Field API Name:** `ssot__LeadStatusId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MobileContactPhoneId

- **Field API Name:** `ssot__MobileContactPhoneId__c`
- **Data Type:** TEXT
- **Description:** Reference to mobile phone number for the lead.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** The ID of the lead’s owner.

### PartnerAccountId

- **Field API Name:** `ssot__PartnerAccountId__c`
- **Data Type:** TEXT
- **Description:** The ID of the partner account for the partner user who owns this lead. Available if Partner Relationship Management is enabled or if digital experiences is enabled and you have partner portal licenses.

### PartyId

- **Field API Name:** `ssot__PartyId__c`
- **Data Type:** TEXT
- **Description:** A unified, in a system, definition of who you are dealing with. For example, John Doe, Northern Trail Outfitters and can be of different types. For example, individual, business or unknown (uncategorized).

### PartyRoleId

- **Field API Name:** `ssot__PartyRoleId__c`
- **Data Type:** TEXT
- **Description:** Reference to business role that this Lead role is an extension of.

### PersonName

- **Field API Name:** `ssot__PersonName__c`
- **Data Type:** TEXT
- **Description:** Full name of the person associated with the lead.

### PhoneContactPointId

- **Field API Name:** `ssot__PhoneContactPointId__c`
- **Data Type:** TEXT
- **Description:** Phone number for the lead.

### PhotoURL

- **Field API Name:** `ssot__PhotoURL__c`
- **Data Type:** TEXT
- **Description:** Path to be combined with the URL of a Salesforce instance, for example, https://yourInstance.salesforce.com/ to generate a URL to request the social network profile image associated with the lead. Generated URL returns an HTTP redirect (code 302) to the social network profile image for the lead.

### PostalCodeId

- **Field API Name:** `ssot__PostalCodeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PotentialValueAmt

- **Field API Name:** `ssot__PotentialValueAmt__c`
- **Data Type:** CURRENCY
- **Description:** Estimated monetary value of the potential opportunity associated with the lead.

### PromotionId

- **Field API Name:** `ssot__PromotionId__c`
- **Data Type:** TEXT
- **Description:** Any type of marketing communication used to inform or persuade target audiences of the relative merits of a product, service, brand or issue.

### PronounSet

- **Field API Name:** `ssot__PronounSet__c`
- **Data Type:** TEXT
- **Description:** The individual's personal pronouns, reflecting their gender identity. Others can use these pronouns to refer to the individual in the third person. Examples: She/Her/Hers or They/Them/Theirs.

### ReferredByContactId

- **Field API Name:** `ssot__ReferredByContactId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ReferredByUserId

- **Field API Name:** `ssot__ReferredByUserId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### StateProvinceId

- **Field API Name:** `ssot__StateProvinceId__c`
- **Data Type:** TEXT
- **Description:** State for the address of the lead. This is a One to One (1:1) relationship field. Leads is the relationship name and State Province is the referenced object. Maximum size is 36 characters.

### StateProvinceName

- **Field API Name:** `ssot__StateProvinceName__c`
- **Data Type:** TEXT
- **Description:** Goegraphical State Province for the address of the lead.

### StreetName

- **Field API Name:** `ssot__StreetName__c`
- **Data Type:** TEXT
- **Description:** Street number and name for the address of the lead.

### Title

- **Field API Name:** `ssot__Title__c`
- **Data Type:** TEXT
- **Description:** Title for the lead, such as CFO or CEO. The maximum size is 128 characters. When converting a lead to a person account, the conversion fails if the lead Title field contains more than 80 characters.

### Website

- **Field API Name:** `ssot__Website__c`
- **Data Type:** TEXT
- **Description:** Website for the lead.
