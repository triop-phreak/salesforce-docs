---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1b39beb6edf273f0780ed38c5d699b6a235070b5de02ee6768620e028625f88
title: Campaign Member Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_members_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_members_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8452df48de8215fdc6d178bf8fb90c8f8c9050268d783774637cc654bcddf91b
description: These fields (in alphabetical order) make up a campaign member.
products:
  - Sales Cloud
release: "264"
---
# Campaign Member Fields

These fields (in alphabetical order) make up a campaign member.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

You can edit most campaign member fields from the related record that the campaign member was created from. Some aren’t visible or editable based on your page layout and field-level security settings.

 
| Field | Description |
| --- | --- |
| Account ID | The name of the account if the campaign member is based on an account. This field is available only if the Accounts as Campaign Members setting is enabled. |
| Campaign | The campaign that the lead or contact is related to. |
| Campaign Member Currency | The default currency for relevant fields on the campaign member. Amounts display in the campaign member’s currency and are also converted to the user’s personal currency. Available only for organizations that use multiple currencies. |
| Campaign Member Type | The record type of the campaign member, which determines the page layout available for the campaign member. (Read only) |
| City | City portion of the lead or contact’s address. |
| Company (Account) | The company, if the campaign member is based on a lead, or the account, if the campaign member is based on a contact. |
| Contact | The name of the contact, if the campaign member is based on a contact. |
| Country | The country for the lead or contact. Entry is selected from a picklist of standard values or entered as text. The limit is 80 characters. |
| Created By | The user who created the campaign member. (Read only) |
| Created Date | The date that the campaign member was created. (Read only) |
| Description | Description of the lead or contact. |
| Do Not Call | Indicates whether the contact wants to be called. |
| Email | Email address of the lead or contact. |
| Email Opt Out | Indicates whether the contact wants to receive emails. |
| Fax | Fax number of the lead or contact. |
| Fax Opt Out | Whether the contact wants to be included in broadcast faxes. |
| First Name | First name of the lead or contact. |
| First Responded Date | Date the campaign member first responded. (Read only) |
| Last Modified By | User who last changed the campaign member record. (Read only) |
| Last Modified Date | The date that the campaign member record was last modified. (Read only) |
| Last Name | Last name of the lead or contact. |
| Lead | The name of the lead, if the campaign member is based on a lead. |
| Lead Source | Source of lead, for example, Advertisement, Partner, or Web. Entry is selected from a picklist of available values, which are set by an administrator. Each picklist value can have up to 40 characters. |
| Mobile | The mobile phone number for the lead or contact. |
| Phone | The phone number for the lead or contact. |
| Related Record | The lead or contact related to this campaign. If the Accounts as Campaign Members setting enabled, the related record can be an account. |
| Responded | Indicates whether the campaign member has responded. |
| Salutation | The salutation for addressing the person, for example, Mr., Ms., Dr., or Prof. |
| State/Province | State or province portion of user’s address. Entry is selected from a picklist of standard values, or entered as text. Up to 80 characters are allowed if the field is a text field. |
| Status | The status of the campaign member, for example, sent or responded. |
| Street | Street portion of the lead or contact's address. |
| Title | The title of the lead or contact, for example, President. |
| Zip/Postal Code | Zip or postal code portion of the lead or contact's address. |