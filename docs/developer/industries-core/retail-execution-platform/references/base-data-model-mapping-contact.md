---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1a6d9981e83552143ab8bf227d521b2985c329527a2cd2989647ce7ac00dea6
title: Contact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-contact.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-contact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb47be95b63d47010bc6bd3633a85470228ef62896a11c041a8b30defaf5caeb
products:
  - Consumer Goods
---
# Contact

This object contains only existing fields. The Consumer Goods Cloud Enhanced Platform Data Model adds no new fields.

## Existing fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`AccountId`|Links the contact to its customer, so that the system lists the contact persons of the customer.||
|`Department`|Stores the department of the contact. Appears and is editable on customer review and capture.||
|`Description`|Stores a free-text description of the contact.||
|`Email`|Stores the email address of the contact.||
|`Fax`|Stores the fax number of the contact.||
|`FirstName`|Stores the first name of the contact.||
|`LastName`|Stores the last name of the contact.||
|`MailingCity`|Stores the city of the address of the contact. Also forms part of the one-line address in the contact list.||
|`MailingCountry`|Stores the country of the address of the contact. Also forms part of the one-line address.||
|`MailingPostalCode`|Stores the postal code of the address of the contact. Also forms part of the one-line address.||
|`MailingState`|Stores the state or region of the address of the contact.||
|`MailingStreet`|Stores the street of the address of the contact. Also forms part of the one-line address.||
|`MobilePhone`|Stores the second phone number of the contact, which is the mobile number.||
|`Phone`|Stores the main phone number of the contact.||
|`Salutation`|Stores the form of address, such as Mr. or Ms. The sales representative chooses it from a list on customer review.||
|`Title`|Stores the job title or function of the contact. Appears in contact lists.||
