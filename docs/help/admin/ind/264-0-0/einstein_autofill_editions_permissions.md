---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea010e47d004536db7039078031a488c0067478dd7b94384e33dc8e6c200b0c9
title: Einstein Autofill Editions and Permissions (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/einstein_autofill_editions_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.einstein_autofill_editions_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 684debc6980852b9e9f6049ec40cf15125bdb0a8d60a703c6fbff7eb9e7ee353
description: Users access Einstein Autofill in their Salesforce org through supported editions, add-ons, and permissions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Einstein Autofill Editions and Permissions (Beta)

Users access Einstein Autofill in their Salesforce org through supported editions, add-ons, and permissions.

- [Editions](#einstein_autofill_editions_permissions__editions)
- [Required Einstein Autofill Add-Ons](https://help.salesforce.com/s/articleView?id=ind.einstein_autofill_editions_permissions.htm&release=264.0.0&type=5)
- [Required Permission Sets](#einstein_autofill_editions_permissions__perms_other)
- [Customization of Permissions](#einstein_autofill_editions_permissions__perms_customize)

## Editions

To use Einstein Autofill, Salesforce admins and users need these editions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions for Industries clouds where Industry Service Excellence Add-On is enabled</td></tr></tbody></table>

## Required Einstein Autofill Add-Ons

To use Einstein Autofill, Salesforce admins and users need these add-ons.

- Einstein GPT Platform
- Salesforce Voice
- Digital Engagement
- Industry Service Excellence

## Required Permission Sets

Einstein Autofill works with Salesforce Voice, Service Cloud Messaging Session, Einstein Prompt Builder, and Omnistudio. You must assign these permission sets to your users.

 
| Permission Set | Description |
| --- | --- |
| Salesforce Voice Contact Center Admin | Enables the user set up the contact center. |
| Salesforce Voice Contact Center Rep | Enables the user make and receive voice calls, listen to call recordings, and view call transcripts. |
| Industry Service Excellence | Gives admins access to the objects and features for Industry Service Excellence. |
| Omnistudio Admin | Grants admins and designers the full Create, Read, Update, and Delete (CRUD) access to the Omnistudio objects. |
| Omnistudio User | Grants consumers Read access to the Omnistudio objects, and Create access to Omniscript Saved Sessions. |
| Prompt Template Manager | Enables users to manage prompt templates by using Prompt Builder and run them.  |
| Prompt Template User | Enables users to run prompt templates by using generative AI features. |
| Service Cloud User | Grants user access to service cloud. |
| Messaging User | Gives Service Cloud users access to Messaging Setup and to the Messaging chat functionality and message session records. |

## Customization of Permissions

If you customize the Autofill feature, such as by adding fields, create a custom permission set. To remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the default permission set in addition to your custom permission sets. This approach makes sure that users always have the latest default permissions.

#### See Also

- [_Salesforce Help:_ Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US)