---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f915bfb36625d4708e6de55a6f47cc804e30caf426433247f53952aa6c51741
title: Best Practices for Tracking Data Privacy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/individuals_things_to_know_privacy_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.individuals_things_to_know_privacy_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa77e9970419db2814ec814e64aa0a5e6a50b5c9e3790e9016644676386b44b6
description: Keep these best practices in mind when storing certain data privacy preferences in data privacy records based on the Individual object.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Best Practices for Tracking Data Privacy

Keep these best practices in mind when storing certain data privacy preferences in data privacy records based on the Individual object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions, including partner and customer community users.</td></tr></tbody></table>

## Encrypting Personal Data

The **Name** field in data privacy records is personal data. Salesforce Shield customers can use [Shield to encrypt this field](https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_pe_encryptable_data.htm). If you’ve added custom fields that contain personal data, consider encrypting them.

## Helping Your Users Decode Individual

After you add the **Individual** field to your page layouts, consider renaming the field to something meaningful for your users. (_Example:_ Manage data privacy _or_ Track customer consent)

## Keeping Renamed Contacts, Leads, and Person Accounts Consistent with Data Privacy Record Names

Renaming a contact, lead, or person account doesn’t update any corresponding privacy data. To keep the name of data privacy records up to date, write an Apex trigger.

## Converting Leads to Existing Contacts

When you convert a lead, you can decide which data privacy record you maintain between the converted lead and the contact.

 
| To Maintain the Data Privacy Record From the | You Need To |
| --- | --- |
| Contact | Sit back and do nothing. |
| Lead | Edit the contact’s IndividualId to replace the ID with the one from the converted lead. If your contact doesn’t include the ID before the conversion, the conversion process populates the field from the converted lead. |

## Creating Community Users from Contacts with Associated Data Privacy Records

To create a new community member from a contact record, first disable Don’t Process and Forget this Individual in the associated data privacy record.

#### See Also

- [Lead Conversion Field Mapping](https://help.salesforce.com/s/articleView?id=sales.lead_conversion_mapping.htm&type=5&language=en_US)