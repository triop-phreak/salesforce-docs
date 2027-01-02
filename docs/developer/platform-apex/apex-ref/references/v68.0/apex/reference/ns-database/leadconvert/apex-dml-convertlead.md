---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29273705e1663420988a1027525755bce7d8dda1c8cb53b08e678fb44c4f3c4b
title: LeadConvert Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-database/leadconvert/apex-dml-convertlead.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-dml-convertlead.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c56e94246591630442f315cbf9a20f8efbd5d392d81f5901f996debdf32b1ce
products:
  - Salesforce Platform
---

# LeadConvert Class

Contains information used for lead conversion.

## Namespace

[Database](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-database.md)

## Usage

The `convertLead` Database method converts a lead into an account and contact or an account and person account, as well as (optionally) an opportunity. The `convertLead` takes an instance of the `Database.LeadConvert` class as a parameter. Create an instance of this class and set the information required for conversion, such as setting the lead, and destination account and contact.

**note:** The `Database.convertLead()` method can take one `LeadConvert` object or a list of `LeadConvert` objects.

## Example

This example shows how to use the `Database.convertLead` method to convert a lead. It inserts a new lead, creates a `LeadConvert` object, sets its status to `converted`, then passes it to the `Database.convertLead` method. Finally, it verifies that the conversion was successful.


```apex
Lead myLead = new Lead(LastName = 'Fry', Company='Fry And Sons');
insert as user myLead;

Database.LeadConvert lc = new Database.LeadConvert();
lc.setLeadId(myLead.id);

LeadStatus convertStatus = [SELECT Id, ApiName FROM LeadStatus WHERE IsConverted=true WITH USER_MODE LIMIT 1];
lc.setConvertedStatus(convertStatus.ApiName);

Database.LeadConvertResult lcr = Database.convertLead(lc, AccessLevel.USER_MODE);
Assert.isTrue(lcr.isSuccess());
```

-   **[LeadConvert Constructors](#leadconvert-constructors)**  

-   **[LeadConvert Methods](#leadconvert-methods)**  


## LeadConvert Constructors

The following are constructors for `LeadConvert`.

-   **[LeadConvert()](#leadconvert)**  


    Creates a new instance of the `Database.LeadConvert` class.


### LeadConvert()

Creates a new instance of the `Database.LeadConvert` class.

#### Signature

`public LeadConvert()`



## LeadConvert Methods

The following are methods for `LeadConvert`. All are instance methods.

-   **[getAccountId()](#getaccountid)**  


    Gets the ID of the account into which the lead will be merged.

-   **[getAccountRecord()](#getaccountrecord)**  


    This method is for internal use only.

-   **[getBypassAccountDedupeCheck()](#getbypassaccountdedupecheck)**  


    This method is for internal use only.

-   **[getBypassContactDedupeCheck()](#getbypasscontactdedupecheck)**  


    This method is for internal use only.

-   **[getContactId()](#getcontactid)**  


    Gets the ID of the contact into which the lead will be merged.

-   **[getContactRecord()](#getcontactrecord)**  


    This method is for internal use only.

-   **[getConvertedStatus()](#getconvertedstatus)**  


    Gets the lead status value for a converted lead.

-   **[getLeadID()](#getleadid)**  


    Gets the ID of the lead to convert.

-   **[getOpportunityId()](#getopportunityid)**  


    Gets the ID of the existing opportunity that will be related to the resulting contact.

-   **[getOpportunityName()](#getopportunityname)**  


    Gets the name of the opportunity to create.

-   **[getOpportunityRecord()](#getopportunityrecord)**  


    This method is for internal use only.

-   **[getOwnerID()](#getownerid)**  


    Gets the ID of the person to own any newly created account, contact, and opportunity.

-   **[getRelatedPersonAccountId()](#getrelatedpersonaccountid)**  


    Gets the ID of the existing person account into which the lead will be converted.

-   **[getRelatedPersonAccountRecord()](#getrelatedpersonaccountrecord)**  


    Gets the entity record of the new person account into which the lead will be converted.

-   **[isDoNotCreateOpportunity()](#isdonotcreateopportunity)**  


    Indicates whether an Opportunity is created during lead conversion (`false`, the default) or not (`true`).

-   **[isOverWriteLeadSource()](#isoverwriteleadsource)**  


    Indicates whether the `LeadSource` field on the target Contact object is overwritten with the contents of the `LeadSource` field in the source Lead object (`true`), or not (`false`, the default).

-   **[isSendNotificationEmail()](#issendnotificationemail)**  


    Indicates whether a notification email is sent to the owner specified by `setOwnerId` (`true`) or not (`false`, the default).

-   **[setAccountId(accountId)](#setaccountidaccountid)**  


    Sets the ID of the account into which the lead is merged. This value is required only when updating an existing account, including person accounts.

-   **[setAccountRecord(accountRecord)](#setaccountrecordaccountrecord)**  


    This method is for internal use only.

-   **[setBypassAccountDedupeCheck(bypassAccountDedupeCheck)](#setbypassaccountdedupecheckbypassaccountdedupecheck)**  


    This method is for internal use only.

-   **[setBypassContactDedupeCheck(bypassContactDedupeCheck)](#setbypasscontactdedupecheckbypasscontactdedupecheck)**  


    This method is for internal use only.

-   **[setContactId(contactId)](#setcontactidcontactid)**  


    Sets the ID of the contact into which the lead will be merged (this contact must be associated with the account specified with `setAccountId`, and `setAccountId` must be specified). This value is required only when updating an existing contact.

-   **[setContactRecord(contactRecord)](#setcontactrecordcontactrecord)**  


    This method is for internal use only.

-   **[setConvertedStatus(status)](#setconvertedstatusstatus)**  


    Sets the lead status value for a converted lead. This field is required.

-   **[setDoNotCreateOpportunity(createOpportunity)](#setdonotcreateopportunitycreateopportunity)**  


    Specifies whether to create an opportunity during lead conversion. The default value is `false`: opportunities are created by default. Set this flag to `true` only if you do not want to create an opportunity from the lead.

-   **[setLeadId(leadId)](#setleadidleadid)**  


    Sets the ID of the lead to convert. This field is required.

-   **[setOpportunityId(opportunityId)](#setopportunityidopportunityid)**  


    Sets the ID of the opportunity into which the lead is merged. This value is required only when updating an existing opportunity.

-   **[setOpportunityName(opportunityName)](#setopportunitynameopportunityname)**  


    Sets the name of the opportunity to create. If no name is specified, this value defaults to the company name of the lead.

-   **[setOpportunityRecord(opportunityRecord)](#setopportunityrecordopportunityrecord)**  


    This method is for internal use only.

-   **[setOverwriteLeadSource(overwriteLeadSource)](#setoverwriteleadsourceoverwriteleadsource)**  


    Specifies whether to overwrite the `LeadSource` field on the target contact object with the contents of the `LeadSource` field in the source lead object. The default value is `false`, to not overwrite the field. If you specify this as `true`, you must also specify `setContactId` for the target contact.

-   **[setOwnerId(ownerId)](#setowneridownerid)**  


    Specifies the ID of the person to own any newly created account, contact, and opportunity. If the application does not specify this value, the owner of the new object will be the owner of the lead.

-   **[setRelatedPersonAccountId(relatedPersonAccountId)](#setrelatedpersonaccountidrelatedpersonaccountid)**  


    Sets the ID of the existing person account into which to convert the lead. This value is required only when updating an existing person account.

-   **[setSendNotificationEmail(sendEmail)](#setsendnotificationemailsendemail)**  


    Specifies whether to send a notification email to the owner specified by `setOwnerId`. The default value is `false`, that is, to not send email.


### getAccountId()

Gets the ID of the account into which the lead will be merged.

#### Signature

`public ID getAccountId()`



#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### `getAccountRecord()`

This method is for internal use only.

### `getBypassAccountDedupeCheck()`

This method is for internal use only.

### `getBypassContactDedupeCheck()`

This method is for internal use only.

### getContactId()

Gets the ID of the contact into which the lead will be merged.

#### Signature

`public ID getContactId()`



#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### `getContactRecord()`

This method is for internal use only.

### getConvertedStatus()

Gets the lead status value for a converted lead.

#### Signature

`public String getConvertedStatus()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getLeadID()

Gets the ID of the lead to convert.

#### Signature

`public ID getLeadID()`



#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### getOpportunityId()

Gets the ID of the existing opportunity that will be related to the resulting contact.

#### Signature

`public ID getOpportunityId()`



#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### getOpportunityName()

Gets the name of the opportunity to create.

#### Signature

`public String getOpportunityName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `getOpportunityRecord()`

This method is for internal use only.

### getOwnerID()

Gets the ID of the person to own any newly created account, contact, and opportunity.

#### Signature

`public ID getOwnerID()`



#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### getRelatedPersonAccountId()

Gets the ID of the existing person account into which the lead will be converted.

#### Signature

`public ID getRelatedPersonAccountId()`



#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### getRelatedPersonAccountRecord()

Gets the entity record of the new person account into which the lead will be converted.

#### Signature

`public ID getRelatedPersonAccountRecord()`



#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### isDoNotCreateOpportunity()

Indicates whether an Opportunity is created during lead conversion (`false`, the default) or not (`true`).

#### Signature

`public Boolean isDoNotCreateOpportunity()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### isOverWriteLeadSource()

Indicates whether the `LeadSource` field on the target Contact object is overwritten with the contents of the `LeadSource` field in the source Lead object (`true`), or not (`false`, the default).

#### Signature

`public Boolean isOverWriteLeadSource()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### isSendNotificationEmail()

Indicates whether a notification email is sent to the owner specified by `setOwnerId` (`true`) or not (`false`, the default).

#### Signature

`public Boolean isSendNotificationEmail()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### setAccountId(accountId)

Sets the ID of the account into which the lead is merged. This value is required only when updating an existing account, including person accounts.

#### Signature

`public Void setAccountId(ID accountId)`



#### Parameters

-   **_accountId_**: Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

#### Return Value

Type: Void

### `setAccountRecord(accountRecord)`

This method is for internal use only.

### `setBypassAccountDedupeCheck(bypassAccountDedupeCheck)`

This method is for internal use only.

### `setBypassContactDedupeCheck(bypassContactDedupeCheck)`

This method is for internal use only.

### setContactId(contactId)

Sets the ID of the contact into which the lead will be merged (this contact must be associated with the account specified with `setAccountId`, and `setAccountId` must be specified). This value is required only when updating an existing contact.

#### Signature

`public Void setContactId(ID contactId)`



#### Parameters

-   **_contactId_**: Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

#### Return Value

Type: Void

#### Usage

If `setContactId` is specified, then the application creates a new contact that is implicitly associated with the account. The contact name and other existing data are not overwritten (unless `setOverwriteLeadSource` is set to true, in which case only the `LeadSource` field is overwritten).

**important:** If you are converting a lead into a person account, do not specify `setContactId` or an error will result. Specify only `setAccountId` of the person account.

### `setContactRecord(contactRecord)`

This method is for internal use only.

### setConvertedStatus(status)

Sets the lead status value for a converted lead. This field is required.

#### Signature

`public Void setConvertedStatus(String status)`



#### Parameters

-   **_status_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

### setDoNotCreateOpportunity(createOpportunity)

Specifies whether to create an opportunity during lead conversion. The default value is `false`: opportunities are created by default. Set this flag to `true` only if you do not want to create an opportunity from the lead.

#### Signature

`public Void setDoNotCreateOpportunity(Boolean createOpportunity)`



#### Parameters

-   **_createOpportunity_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

#### Return Value

Type: Void

### setLeadId(leadId)

Sets the ID of the lead to convert. This field is required.

#### Signature

`public Void setLeadId(ID leadId)`



#### Parameters

-   **_leadId_**: Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

#### Return Value

Type: Void

### setOpportunityId(opportunityId)

Sets the ID of the opportunity into which the lead is merged. This value is required only when updating an existing opportunity.

#### Signature

`public Void setOpportunityId(ID opportunityId)`



#### Parameters

-   **_opportunityId_**: Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

#### Return Value

Type: Void

### setOpportunityName(opportunityName)

Sets the name of the opportunity to create. If no name is specified, this value defaults to the company name of the lead.

#### Signature

`public Void setOpportunityName(String opportunityName)`



#### Parameters

-   **_opportunityName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

#### Usage

The maximum length of this field is 80 characters.

If `setDoNotCreateOpportunity` is true, no Opportunity is created and this field must be left blank; otherwise, an error is returned.

### `setOpportunityRecord(opportunityRecord)`

This method is for internal use only.

### setOverwriteLeadSource(overwriteLeadSource)

Specifies whether to overwrite the `LeadSource` field on the target contact object with the contents of the `LeadSource` field in the source lead object. The default value is `false`, to not overwrite the field. If you specify this as `true`, you must also specify `setContactId` for the target contact.

#### Signature

`public Void setOverwriteLeadSource(Boolean overwriteLeadSource)`



#### Parameters

-   **_overwriteLeadSource_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

#### Return Value

Type: Void

### setOwnerId(ownerId)

Specifies the ID of the person to own any newly created account, contact, and opportunity. If the application does not specify this value, the owner of the new object will be the owner of the lead.

#### Signature

`public Void setOwnerId(ID ownerId)`



#### Parameters

-   **_ownerId_**: Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

#### Return Value

Type: Void

#### Usage

This method is not applicable when merging with existing objects—if `setOwnerId` is specified, the `ownerId` field is not overwritten in an existing account or contact.

### setRelatedPersonAccountId(relatedPersonAccountId)

Sets the ID of the existing person account into which to convert the lead. This value is required only when updating an existing person account.

#### Signature

`public Void setRelatedPersonAccountId(ID relatedPersonAccountId)`



#### Parameters

-   **_relatedPersonAccountId_**: Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

#### Return Value

Type: Void

### setSendNotificationEmail(sendEmail)

Specifies whether to send a notification email to the owner specified by `setOwnerId`. The default value is `false`, that is, to not send email.

#### Signature

`public Void setSendNotificationEmail(Boolean sendEmail)`



#### Parameters

-   **_sendEmail_**: Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

#### Return Value

Type: Void

