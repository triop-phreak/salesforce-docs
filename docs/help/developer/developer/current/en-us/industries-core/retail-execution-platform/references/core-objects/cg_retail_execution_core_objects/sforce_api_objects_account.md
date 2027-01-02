---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5aaf224fd7d858ef35e8644cd007836980ef0320173d0461b6b299c4b6b8dd0
title: Account
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_account.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_account.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 945f4418450ebe3a4c1621014e4af8d939a4d429ca81cef48b363bce67bb924f
products:
  - Consumer Goods
---
# Account

Represents an individual account, which is an organization or person involved with your business (such as customers, competitors, and partners).

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `merge()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountNumber

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Account number assigned to the account (not the unique, auto-generated ID assigned during creation). Can have up to 40 characters.

### AccountSource

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Source of the account record. The source is selected from an administrator-set picklist. Each picklist value can have up to 40 characters.

Possible values are:

-   `Advertisement`
-   `Employee Referral`
-   `External Referral`
-   `Other`
-   `Partner`
-   `Public Relations`
-   `Seminar - Internal`
-   `Seminar - Partner`
-   `Trade Show`
-   `Web`
-   `Word of mouth`

### AnnualRevenue

**Type:** currency

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Estimated annual revenue of the account.

### BillingAddress

**Type:** address

**Properties:** Filter, Nillable

**Description:** Compound form of the billing address. Read-only. See Address Compound Fields for details on compound address fields.

### BillingCity

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Details for the billing address of this account. Maximum size is 40 characters.

### BillingCountry

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Details for the billing address of this account. Maximum size is 80 characters.

### BillingGeocodeAccuracy

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Accuracy level of the geocode for the billing address. For details on geolocation compound fields, see Compound Field Considerations and Limitations.

Possible values are:

-   `Address`
-   `Block`
-   `City`
-   `County`
-   `ExtendedZip`
-   `NearAddress`
-   `Neighborhood`
-   `State`
-   `Street`
-   `Unknown`
-   `Zip`

### BillingLatitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Used with BillingLongitude to specify the precise geolocation of a billing address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places. For details on geolocation compound fields, see Compound Field Considerations and Limitations.

### BillingLongitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Used with BillingLatitude to specify the precise geolocation of a billing address. Acceptable values are numbers between –180 and 180 with up to 15 decimal places. See Compound Field Considerations and Limitations for details on geolocation compound fields.

### BillingPostalCode

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Details for the billing address of this account. Maximum size is 20 characters.

### BillingState

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Details for the billing address of this account. Maximum size is 80 characters.

### BillingStreet

**Type:** textarea

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Street address for the billing address of this account.

### Description

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** Text description of the account. Limited to 32,000 KB.

### EndDate

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The date the patient account becomes inactive. This field is for Health Cloud only.

### Fax

**Type:** phone

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Fax number of the account.

### Industry

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Industry associated with the account. Can have up to 40 characters. Possible values are: Agriculture Apparel Banking Biotechnology Chemicals Communications Construction Consulting Education Electronics Energy Engineering Entertainment Environmental Finance Food & Beverage Government Healthcare Hospitality Insurance Machinery Manufacturing Media Not For Profit Other Recreation Retail Shipping Technology Telecommunications Transportation Utilities

### Jigsaw

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** References the ID of a company in Data.com. Accounts imported from Data.com always have a value in this field, while accounts not imported from Data.com have a null value. Can have up to 20 characters. Available in API version 22.0 and later. Label is Data.com Key. This field is available only on business accounts.

### JigsawCompanyId

**Type:** string

**Properties:** Filter, Group, Nillable, Sort

**Description:** ID of a company in Data.com.

**Relationship Name:** JigsawCompany

### LastActivityDate

**Type:** date

**Properties:** Filter, Group, Nillable, Sort

**Description:** Date when a user last modified the record.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** Most recent date on which a user referenced the record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** Most recent date on which a user viewed the record.

### MasterRecordId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** If this object was deleted as the result of a merge, then this field contains the ID of the record that was kept. If this object was deleted for any other reason, or hasn’t been deleted, the value is null . This field is a relationship field.

**Relationship Name:** MasterRecord

**Relationship Type:** Lookup

**Refers To:** Account

### Name

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Unique identification of the account.

### NumberOfEmployees

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Number of employees working at the company that’s represented by the account. Can have up to eight digits.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the user who currently owns the account. Default value is the user logged in to the API to perform the create. If you have set up account teams in your company, the result of updating this field depends on your version of the API:. For API version 12.0 and later, sharing records are kept for all objects. For API version before 12.0, sharing records are deleted. For API version 16.0 and later, users must have the Transfer Record permission to update (transfer) account ownership. This field is a relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** User

### ParentId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the parent object, if any. This field is a relationship field.

**Relationship Name:** Parent

**Relationship Type:** Lookup

**Refers To:** Account

### Phone

**Type:** phone

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Phone number of the account. Can have up to 40 characters.

### PhotoUrl

**Type:** url

**Properties:** Filter, Group, Nillable, Sort

**Description:** Path to be combined with the URL of a Salesforce instance (for example, `https://yourInstance.salesforce.com/`) to generate a URL to request the social network profile image associated with the account. Generated URL returns an HTTP redirect (code 302) to the social network profile image for the account. Returns a blank if Social Accounts and Contacts aren’t enabled for the company or are disabled for the requesting user.

### ShippingAddress

**Type:** address

**Properties:** Filter, Nillable

**Description:** Read-only. Compound form of the shipping address. See Address Compound Fields for details on compound address fields.

### ShippingCity

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Details of the shipping address for this account. City maximum size is 40 characters

### ShippingCountry

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Details of the shipping address for this account. Country maximum size is 80 characters.

### ShippingGeocodeAccuracy

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Accuracy level of the geocode for the shipping address. For details on geolocation compound fields, see Compound Field Considerations and Limitations.

Possible values are:

-   `Address`
-   `Block`
-   `City`
-   `County`
-   `ExtendedZip`
-   `NearAddress`
-   `Neighborhood`
-   `State`
-   `Street`
-   `Unknown`
-   `Zip`

### ShippingLatitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Used with ShippingLongitude to specify the precise geolocation of a shipping address. Acceptable values are numbers between –90 and 90 with up to 15 decimal places. For details on geolocation compound fields, see Compound Field Considerations and Limitations.

### ShippingLongitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Used with ShippingLatitude to specify the precise geolocation of an address. Acceptable values are numbers between –180 and 180 with up to 15 decimal places. For details on geolocation compound fields, see Compound Field Considerations and Limitations.

### ShippingPostalCode

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Details of the shipping address for this account. Postal code maximum size is 20 characters.

### ShippingState

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Details of the shipping address for this account. State maximum size is 80 characters.

### ShippingStreet

**Type:** textarea

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The street address of the shipping address for this account. Maximum of 255 characters.

### SicDesc

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Brief description of an company line of business, based on the SIC code. Can have up to 80 characters. This field is available only on business accounts.

### Type

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Type of account.

Possible values are:

-   `Analyst`
-   `Competitor`
-   `Customer`
-   `Integrator`
-   `Investor`
-   `Other`
-   `Partner`
-   `Press`
-   `Prospect`
-   `Reseller`

### Website

**Type:** url

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Website of the account. Can have up to 255 characters.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[AccountHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[AccountOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[AccountShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
