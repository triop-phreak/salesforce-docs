---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c16e6cde5bf55ef940723b20586de1660d02335f47970df2a18363df4b546b50
title: Contact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_contact.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_contact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a370c5c62808fb2163038bc258f49e0e98b940a821682ebdc5784858e53b3093
products:
  - Consumer Goods
---
# Contact

Represents a contact, which is a person associated with an account.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `merge()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the account that’s the parent of this contact. We recommend that you update up to 50 contacts simultaneously when changing the accounts on contacts enabled for a Customer Portal or partner portal. We also recommend that you make this update after business hours. This is a relationship field.

**Relationship Name:** Account

**Relationship Type:** Lookup

**Refers To:** Account

### AssistantName

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The assistant’s name.

### AssistantPhone

**Type:** phone

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The assistant’s phone number. Label is Asst. Phone .

### Birthdate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The contact’s birthdate. Filter criteria for report filters, list view filters, and SOQL queries ignore the year portion of the Birthdate field. For example, this SOQL query returns contacts with birthdays later in the year than today: SELECT Name, Birthdate FROM Contact WHERE Birthdate > TODAY

### BuyerAttributes

**Type:** multipicklist

**Properties:** Create, Filter, Nillable, Restricted picklist, Update

**Description:** If Automatic Contact Enhancements or Buyer Relationship Map is enabled, this field contains the role of the contact in the opportunity or account. Possible values are: BusinessUser —For example, an end user. Key value. Buyer —Key value Champion —Key value DecisionMaker —Shown in green on a contact in the buyer relationship map UI. Key value. Detractor —Shown in red on a contact in the buyer relationship map UI. Key value. Evaluator ExecutiveSponsor —Key value TechnicalExpert Key values represent key contacts on an opportunity or account. If a buyer relationship map doesn’t have contacts with key values, then Salesforce prompts you to add them. Having all key values represented on the map provides a full view of the deal or account, increasing sales success. To ensure that the buyer relationship map feature works as expected, don't modify field values. For example, if you change Detractor to Detract , the value isn’t shown in red in a...

Possible values are:

-   `BusinessUser`
-   `Buyer`
-   `Champion`
-   `DecisionMaker`
-   `Detractor`
-   `Evaluator`
-   `ExecutiveSponsor`
-   `TechnicalExpert`

### ContactSource

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** If Automatic Contact Creation is enabled, this field indicates whether the contact was created automatically. A possible value is: Auto Create

Possible values are:

-   `Auto Create`
-   `Email Message`
-   `Meeting Digest`
-   `Seller Home`

### Department

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The contact’s department.

### DepartmentGroup

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** If Automatic Contact Enhancements or Buyer Relationship Map is enabled, this field contains the business unit, function, or department that the contact belongs to in the organization. Possible values are: chiefExecutive —Key value customerSuccess —For example, wealth management, consumer banking, subject matter experts, or healthcare research experts. finance —Includes pricing and procurement. Key value. humanResources legal —Key value marketing other sales support —For example, tech support or customer support. tech —For example, IT or engineering. Key value. Key values represent key contacts on an opportunity or account. If a buyer relationship map doesn’t have contacts with key values, then Salesforce prompts you to add them. Having all key values represented on the map provides a full view of the deal or account, increasing sales success. This field is available with all profiles except custom and minimum-access. To provide...

Possible values are:

-   `chiefExecutive`
-   `customerSuccess`
-   `finance`
-   `humanResources`
-   `legal`
-   `marketing`
-   `other`
-   `sales`
-   `support`
-   `tech`

### Description

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** A description of the contact. Label is Contact Description up to 32 KB.

### Email

**Type:** email

**Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** The contact’s email address.

### EmailBouncedDate

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** If bounce management is activated and an email sent to the contact results in a hard bounce, the date and time of the bounce.

### EmailBouncedReason

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** If bounce management is activated and an email sent to the contact results in a hard bounce, the reason for the bounce.

### Fax

**Type:** phone

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The contact’s fax number. Label is Business Fax .

### FirstName

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The contact’s first name up to 40 characters.

### HomePhone

**Type:** phone

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The contact’s home phone number. Label is Home Phone .

### IndividualId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the data privacy record associated with this contact. This field is available if Data Protection and Privacy is enabled. This is a relationship field.

**Relationship Name:** Individual

**Relationship Type:** Lookup

**Refers To:** Individual

### IsEmailBounced

**Type:** boolean

**Properties:** Defaulted on create, Filter, Group, Sort

**Description:** If bounce management is activated and an email is sent to a contact, indicates whether the email results in a soft or hard bounce ( true ) or not ( false ).

### Jigsaw

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** References the company’s ID in Data.com. If an account has a value in this field, it means that the account was imported from Data.com. If the field value is null , the account wasn’t imported from Data.com. Maximum size is 20 characters. Available in API version 22.0 and later. Label is Data.com Key . The Jigsaw field is exposed in the API to support troubleshooting for import errors and reimporting of corrected data. Do not modify this value.

### JigsawContactId

**Type:** string

**Properties:** Filter, Group, Nillable, Sort

**Description:** The ID of the contact in reference to Jigsaw . The Jigsaw field is exposed in the API to support troubleshooting for import errors and reimporting of corrected data. Don’t modify the value in the Jigsaw field.

### LastActivityDate

**Type:** date

**Properties:** Filter, Group, Nillable, Sort

**Description:** Value is the most recent of either: Due date of the most recent event logged against the record. Due date of the most recently closed task associated with the record.

### LastCURequestDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The last date that a Stay-in-Touch request was sent to the contact.

### LastCUUpdateDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The last time a Stay-in-Touch update was processed for the contact.

### LastName

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Required. Last name of the contact up to 80 characters.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view ( LastReferencedDate ) but not viewed it.

### LeadSource

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The source of the lead that was converted to this contact.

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

### MailingAddress

**Type:** address

**Properties:** Filter, Nillable

**Description:** The compound form of the mailing address. Read-only. For details on compound address fields, see Address Compound Fields .

### MailingCity

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Mailing address details.

### MailingCountry

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Mailing address details.

### MailingGeocodeAccuracy

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Accuracy level of the geocode for the mailing address. For details on geolocation compound field, see Compound Field Considerations and Limitations.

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

### MailingLatitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Used with MailingLongitude to specify the precise geolocation of a mailing address. Acceptable values are numbers between –90 and 90 up to 15 decimal places. For details on geolocation compound fields, see Compound Field Considerations and Limitations.

### MailingLongitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Used with MailingLatitude to specify the precise geolocation of a mailing address. Acceptable values are numbers between –180 and 180 up to 15 decimal places. For details on geolocation compound fields, see Compound Field Considerations and Limitations.

### MailingPostalCode

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Mailing address details.

### MailingState

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Mailing address details.

### MailingStreet

**Type:** textarea

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Street address for mailing address.

### MasterRecordId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** If this record was deleted as the result of a merge, this field contains the ID of the record that remains. If this record was deleted for any other reason, or hasn’t been deleted, the value is null . This is a relationship field.

**Relationship Name:** MasterRecord

**Relationship Type:** Lookup

**Refers To:** Contact

### MobilePhone

**Type:** phone

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Contact’s mobile phone number. Label is Mobile Phone .

### Name

**Type:** string

**Properties:** Filter, Group, Sort

**Description:** Concatenation of FirstName , MiddleName , LastName , and Suffix up to 203 characters, including whitespaces.

### OtherAddress

**Type:** address

**Properties:** Filter, Nillable

**Description:** The compound form of the other address. Read-only. For details on compound address fields, see Address Compound Fields .

### OtherCity

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Alternate address details.

### OtherCountry

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Alternate address details.

### OtherGeocodeAccuracy

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Accuracy level of the geocode for the other address. For details on geolocation compound fields, see Compound Field Considerations and Limitations.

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

### OtherLatitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Used with OtherLongitude to specify the precise geolocation of an alternate address. Acceptable values are numbers between –90 and 90 up to 15 decimal places. For details on geolocation compound fields, see Compound Field Considerations and Limitations.

### OtherLongitude

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Used with OtherLatitude to specify the precise geolocation of an alternate address. Acceptable values are numbers between –180 and 180 up to 15 decimal places. For details on geolocation compound fields, see Compound Field Considerations and Limitations.

### OtherPhone

**Type:** phone

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Phone for alternate address.

### OtherPostalCode

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Alternate address details.

### OtherState

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Alternate address details.

### OtherStreet

**Type:** textarea

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Street for alternate address.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The ID of the owner of the account associated with this contact. This is a relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** User

### Phone

**Type:** phone

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Phone number for the contact. Label is Business Phone .

### PhotoUrl

**Type:** url

**Properties:** Filter, Group, Nillable, Sort

**Description:** Path to be combined with the URL of a Salesforce instance ( Example: https:// yourInstance .salesforce.com/) to generate a URL to request the social network profile image associated with the contact. Generated URL returns an HTTP redirect (code 302) to the social network profile image for the contact. Empty if Social Accounts and Contacts isn't enabled or if Social Accounts and Contacts is disabled for the requesting user.

### ReportsToId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the contact that this contact reports to. This is a relationship field.

**Relationship Name:** ReportsTo

**Relationship Type:** Lookup

**Refers To:** Contact

### Salutation

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Honorific abbreviation, word, or phrase to be used in front of name in greetings, such as Dr. or Mrs.

Possible values are:

-   `Dr.`
-   `Mr.`
-   `Mrs.`
-   `Ms.`
-   `Mx.`
-   `Prof.`

### Title

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Title of the contact, such as CEO or Vice President.

### TitleType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** If Automatic Contact Enhancements or Buyer Relationship Map is enabled, this field contains the hierarchical position that the contact holds in the organization. In the UI, this field is shown as Seniority Level. Possible values are: ceo —Key value directorOrManager —Key value executive —Key value individualContributor vp —VP or Head of Department. Key value. Key values represent key contacts on an opportunity or account. If a buyer relationship map doesn’t show contacts with key values, then Salesforce prompts you to add them. Having all key values represented on the map provides a complete picture of the deal or account, increasing sales success. This field is available with all profiles except custom and minimum-access. To provide access, use field-level security in Object Manager.

Possible values are:

-   `ceo`
-   `directorOrManager`
-   `executive`
-   `individualContributor`
-   `vp`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[ContactHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[ContactOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[ContactShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
