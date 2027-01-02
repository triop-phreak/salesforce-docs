---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 977ca3a5022e5df931c678ed3b2d098b2d66220a1396e40e839afa386db543f4
title: CampaignMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-campaignmember.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaignmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8515b6c08cc11437482e20421c23f382fb6bca777d22f5fddf7822a507c6ed90
products:
  - Salesforce Platform
---

# CampaignMember

The CampaignMember object represents the relationship between a campaign and either a lead or a contact. If the Accounts as Campaign Members setting is enabled in an org, CampaignMember can also represent the relationship between a campaign and an account.

**note:** If you’re importing CampaignMember data into Salesforce and want to set the value for an audit field, such as `CreatedDate`, contact Salesforce. Audit fields are automatically updated during API operations unless you request to set these fields yourself.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Customer Portal users can’t access this object.

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 50.0
- **Description:** ID of the account related to the campaign. This field is available only if the Accounts as Campaign Members setting is enabled in the org.

This field is a relationship field.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### CampaignId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. The ID of the campaign related to the lead or contact.

This field is a relationship field.
- **Relationship name:** Campaign
- **Relationship type:** relationship
- **Refers to:** [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html)

### City

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 36.0
- **Description:** The city for the address of the lead or contact. In orgs with the Accounts as Campaign Members setting enabled, this field can be the city for the account.

### CompanyOrAccount

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 36.0
- **Description:** The company or account of the lead or contact.

### ContactId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Required. The ID of a contact that's related to the campaign.

This field is a relationship field.
- **Relationship name:** Contact
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### Country

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 36.0
- **Description:** The country for the address of the lead or contact. In orgs with the Accounts as Campaign Members setting enabled, this field can be the country for the account.

### Description

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 36.0
- **Description:** The description of the associated lead or contact. In orgs with the Accounts as Campaign Members setting enabled, this field can be the description of the account.

### DoNotCall

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 36.0
- **Description:** Indicates that the lead or contact doesn’t want to be called. In orgs with the Accounts as Campaign Members setting enabled, this field can indicate the account doesn’t want to be called.
- **Default value:** false

### Email

- **Type:** email
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 36.0
- **Description:** Email address for the lead or contact. In orgs with the Accounts as Campaign Members setting enabled, this field can be the email address for the account.

### Fax

- **Type:** phone
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 36.0
- **Description:** Fax number for the lead or contact. In orgs with the Accounts as Campaign Members setting enabled, this field can be the fax number for the account.

### FirstName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 36.0
- **Description:** The first name of the lead or contact.

### FirstRespondedDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 6.0
- **Description:** This field indicates the date that the campaign member received a status of Responded.

### HasOptedOutOfEmail

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 36.0
- **Description:** This field indicates the email opt-out preference for the lead or contact. A value of `false` indicates that the lead or contact is opted in to emails. A value of `true` indicates that they’re opted out. In orgs with the Accounts as Campaign Members setting enabled, this field can be the opt-out preference for the account email address.
- **Default value:** false

### HasOptedOutOfFax

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 36.0
- **Description:** This field indicates the fax opt-out preferences for the lead or contact. A value of false indicates that the lead or contact is opted in to receiving faxes. A value of true indicates that they’re opted out. In orgs with the Accounts as Campaign Members setting enabled, this field can indicate the account has opted out of faxes.
- **Default value:** false

### HasResponded

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** This field indicates whether the campaign member has responded to the campaign (`true`) or not (`false`). Label is **Responded**.
- **Default value:** false

### IsStopped

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 29.0
- **Default value:** false

### LastName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 36.0
- **Description:** The last name of the lead or contact. The limit is 80 characters.

### LeadId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Required. The ID of a lead that's related to the campaign.

This field is a relationship field.
- **Relationship name:** Lead
- **Relationship type:** relationship
- **Refers to:** [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

### LeadOrContactId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 36.0
- **Description:** The ID of a lead or contact that's related to the campaign. In orgs with the Accounts as Campaign Members setting enabled, this field also accepts an account ID.
- **Relationship name:** LeadOrContact
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

### LeadOrContactOwnerId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 36.0
- **Description:** The ID of the owner of the associated lead or contact owner. In orgs with the Accounts as Campaign Members setting enabled, this field can be the owner of the account.

This field is a polymorphic relationship field.
- **Relationship name:** LeadOrContactOwner
- **Relationship type:** polymorphic
- **Refers to:** Queue, [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### LeadSource

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 36.0
- **Description:** The source where the lead was obtained.

### MilestoneStatus

- **Type:** string
- **Properties:** Group, Nillable, Sort
- **Introduced:** API version 29.0

### MobilePhone

- **Type:** phone
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 36.0
- **Description:** The mobile phone number of the lead or contact. In orgs with the Accounts as Campaign Members setting enabled, this field can be the mobile phone number for the account.

### Name

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 34.0
- **Description:** The first and last name of the lead or contact that's related to the campaign member.

### Phone

- **Type:** phone
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 36.0
- **Description:** The phone number of the lead or contact. In orgs with the Accounts as Campaign Members setting enabled, this field can be the phone number for the account.

### PostalCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 36.0
- **Description:** The postal code for the lead or contact. In orgs with the Accounts as Campaign Members setting enabled, this field can be the postal code for the account.

### ProspectId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 63.0
- **Relationship name:** Prospect
- **Relationship type:** relationship
- **Refers to:** [Prospect](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-prospect.html)

### Salutation

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 36.0
- **Description:** Salutation for the lead or contact.

### SlaExitDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 29.0

### SlaStartDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 29.0

### State

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 36.0
- **Description:** The state for the address of the lead or contact. The limit is 80 characters. In orgs with the Accounts as Campaign Members setting enabled, this field can be the state of the account address.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Controls the `HasResponded` flag on this object. You can't directly set the `HasResponded` flag, as it’s read-only. You can set it indirectly by setting this field in a create or update call. Each predefined value implies a `HasResponded` flag value. Each time you update this field, you implicitly update the `HasResponded` flag. In the Salesforce user interface, Marketing users can define valid status values for the `Status` picklist. They can choose one status as the default status. For each `Status` field value, they can also select which values to count as “Responded,” meaning that the `HasResponded` flag is set to `true` for those values. The limit is 40 characters.

When you create or update campaign members, use the text value for `Status` instead of the ID from the CampaignMemberStatus object.

### StopStartDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 29.0

### Street

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 36.0
- **Description:** The street for the address of the lead or contact. In orgs with the Accounts as Campaign Members setting enabled, this field can be the street of the account address.

### Title

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 36.0
- **Description:** Title for the lead or contact.

### Type

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 36.0
- **Description:** Indicates if the campaign member is a lead or a contact. In orgs with the Accounts as Campaign Members setting enabled, this field can indicate an account.

## Usage

Each record has a unique ID, and must contain either a `ContactId` or a `LeadId`, but can't contain both. Any attempt to create a single record with both results in a successful insert but only the `ContactId` is inserted. However, you can create two separate records on a Campaign—one for the Lead and one for the Contact.

In orgs with the Accounts as Campaign Members setting enabled, the unique ID can be an `AccountID`.

Standard fields from a lead or contact are associated with the CampaignMember object, but you can’t query them directly. To include a `Phone` in your query, for example, query the field from the Lead object.

```
SELECT Id, (SELECT Phone FROM Lead)
FROM CampaignMember
```

This object is defined only for orgs that have the marketing feature and valid marketing licenses. If your org doesn’t have the marketing feature or valid marketing licenses, this object doesn’t appear in the `describeGlobal()` call, and you can't use `describeSObjects()` or `query()` with this object.

**note:** If you want to track lead-based campaign members you convert to contacts, provide both a ContactId and a LeadId. Otherwise, only use one ID type.

To issue `create()` requests to the API, your account only requires read access to campaigns.

If the record doesn’t exist for the specified `ContactId` or `LeadId`, then a new record is created. If the record exists, an error is returned and no update is made. To update an existing record, specify the ID of the CampaignMember record to update.

To delete a record, specify the ID of the CampaignMember record.

When creating or updating records, the `Status` field value specified in the call is verified as a valid status for the given Campaign:

- If the specified `Status` value is a valid status, the value is updated, and the `HasResponded` field is updated to either `true` or `false`, depending on the `Status` value association with `HasResponded`.
- If the specified `Status` value isn’t a valid status, the API assigns the default status to the `Status` field and updates the `HasResponded` field with the associated value. However, if the given Campaign doesn’t have a default status, the API assigns the value specified in the call to the `Status` field, and the `HasResponded` field is set to `false`.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CampaignMemberChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 46.0.

