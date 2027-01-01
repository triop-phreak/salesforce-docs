---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4a6a1dd1ecc028678bd6904e1b43b81335c5354d14ecd0410264c5318e237b4
title: Anonymize Inactive Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_object_processing.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_object_processing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a647a96b3367e5af1dbb01f99a084e07fd6611355bcebc0861f47fb6c233f176
description: With Data Management and Right to Be Forgotten (RTBF) policies, you can anonymize data for users who no longer access your org or Experience Cloud sites. Understand the unique functionality and limitations that apply when processing data on the User object.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Anonymize Inactive Users

With Data Management and Right to Be Forgotten (RTBF) policies, you can anonymize data for users who no longer access your org or Experience Cloud sites. Understand the unique functionality and limitations that apply when processing data on the User object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

When you add the User object to a privacy policy, the available processing options differ from other objects. On the Data Handling screen, you can select Anonymize User or Mask.

## Anonymize User

This option obfuscates all standard fields automatically. You can manually configure how custom fields are masked. Whereas users typically receive email notifications that their usernames were modified, Anonymize User bypasses the notification.

You're required to enter a new static value for the Username field, and the value must include the '@' symbol. When the policy executes, the user ID is appended as part of the new username. For example, if you enter anonymized@mycompany.com, the value becomes anonymized@mycompany.com0052x00000B8sDA after processing.

To enable the Anonymize User option, from User Management Settings Setup, turn on **Scramble Specific Users’ Data**.

## Mask

By selecting Mask, you can specify the processing rules for both standard and custom fields. Keep in mind that when you modify the Username field via Mask, an email notification is sent to the affected user.

To learn more about masking records, see [Mask or Delete Records on an Object](https://help.salesforce.com/s/articleView?id=xcloud.mask_delete_data_management_policies.htm&release=264.0.0&type=5 "Define how an object’s records are masked or deleted from your org, and determine how related files and attachments are handled.").

## User Object Processing Limitations

These limitations apply to both the Mask and Anonymize User methods.

- You can’t delete records on the User object.
- Privacy policies only process inactive users. Active users are excluded automatically.