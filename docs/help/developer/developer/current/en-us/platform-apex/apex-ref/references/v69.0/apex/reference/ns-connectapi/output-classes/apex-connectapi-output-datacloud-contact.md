---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04ee003672daa74250d024e8f3c5fc9b5ed70f675549ff7a432088a63c862729
title: ConnectApi.DatacloudContact
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-datacloud-contact.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-datacloud-contact.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfee328be52a9412021ccf6f84ffd0deb5eeb1e260d82ab3b1058aadc1c2dd43
products:
  - Salesforce Platform
---

# ConnectApi.DatacloudContact

Information about a Data.com contact.

All contact information is visible for contacts that you purchased. If you have not purchased a contact, some of the fields will be hidden. Hidden fields are fully or partially hidden by asterisks “\*\*\*.”

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`address`|[ConnectApi.Address](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-address.md#connectapiaddress)|The contact’s business address.|32.0|
|`companyId`|String|A unique numerical identifier for the company where the contact works. This is the Data.com identifier for a company.|32.0|
|`companyName`|String|The company name where the contact works.|32.0|
|`contactId`|String|A unique numerical identifier for the contact. This is the Data.com identifier for a contact.|32.0|
|`department`|String|The department in the company where the contact works. Here are some possible departments.<ul><li>Engineering</li><li>IT</li><li>Marketing</li><li>Sales</li></ul>|32.0|
|`email`|String|The most current business email address for the contact.|32.0|
|`firstName`|String|The first name of the contact.|32.0|
|`isInactive`|Boolean|Whether this contact is active (true) or not (false). Inactive contacts have out-of-date information in Data.com.|32.0|
|`isOwned`|Boolean|Whether this contact is owned (true) or not (false).|32.0|
|`lastName`|String|The last name of the contact.|32.0|
|`level`|String|A human resource label that designates a person’s level in the company. Here are some possible levels.<ul><li>C-Level</li><li>Director</li><li>Manager</li><li>Staff</li></ul>|32.0|
|`phoneNumbers`|[ConnectApi.PhoneNumber](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-phone-num.md#connectapiphonenumber)|Telephone numbers for the contact, which can include direct-dial business telephone numbers, mobile telephone numbers, and business headquarters telephone numbers. The type of telephone number is also indicated.|32.0|
|`title`|String|The title of the contact, such as CEO or Vice President.|32.0|
|`updatedDate`|Datetime|The date of the most recent change to this contact’s information.|32.0|

**See Also**  


-   [ConnectApi.DatacloudContacts](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-datacloud-contact-collection.md)

