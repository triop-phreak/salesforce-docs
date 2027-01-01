---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 007de3fdb2f6b1da43b8793a0ef126e7541173e8b0afc132e885711654e6a5fc
title: Privacy Policy Tips and Best Practices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/privacy_policy_tips.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.privacy_policy_tips.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb8b17629351a3baea9d6c9afadb457193cd54c60f9a209c26f1a5163604d9fe
description: Keep these tips and guidelines in mind while implementing Data Management or Right to Be Forgotten policies.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Privacy Policy Tips and Best Practices

Keep these tips and guidelines in mind while implementing Data Management or Right to Be Forgotten policies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

## Develop policies in a sandbox

To avoid unintentionally modifying or deleting data in your production org, create and test privacy policies in a sandbox. If a policy includes data retention, view the retained records in your sandbox data store and verify that the field values were copied as expected. This way, your production org data is preserved in case there are configuration errors or unexpected processing issues.

For convenient testing and deployment, Privacy Center allows you to export policies directly between your sandbox and production orgs. See [Export Policies Between Sandbox and Production](https://help.salesforce.com/s/articleView?id=xcloud.export_policies_between_sandbox_and_production.htm&release=264.0.0&type=5 "You can export privacy policies directly between your sandbox and production org. Use this feature to develop, test, and troubleshoot privacy policies while quickly converting them between your Salesforce environments.").

## Manage record deletion settings at the policy or object level

These record deletion settings are available both at the policy level and the object level.

- Delete records from related history object
- Delete records from Field Audit Trail
- Permanently delete records

If a setting is enabled at the policy level, it’s applied to all objects on the policy, and you can no longer edit the setting at the object level. If you want to apply a setting only to certain objects, don’t select it at the policy level. For more information, see [Mask or Delete Records on an Object](https://help.salesforce.com/s/articleView?id=xcloud.mask_delete_data_management_policies.htm&release=264.0.0&type=5 "Define how an object’s records are masked or deleted from your org, and determine how related files and attachments are handled.").

## Know the risks of permanently deleting records

If you select the option to permanently delete records, you can’t recover those records from the Recycle Bin. We recommend backing up your records before permanently deleting them. That way, you have the option to restore them.

## Understand data deletion and the Recycle Bin

Deleted data moves to the Recycle Bin and is temporarily stored for 15 days. When the data expires, it’s permanently deleted and can't be recovered. The Recycle Bin has a limited capacity based on your org's storage allocation. If this capacity is exceeded, older items can be permanently deleted before the 15-day window expires.

When a parent record is moved to the Recycle Bin, its child record is soft-deleted but not visible in the Recycle Bin. If the parent record is restored from the Recycle Bin, the child record is also restored.

## Avoid policy job delays

Because multiple privacy jobs can’t run concurrently, sometimes jobs begin later than their scheduled time. To avoid having jobs backed up in the queue, we recommend staggering the scheduled run times for your policies.

## Work around data processing restrictions between parent and child objects

Field restrictions or dependencies sometimes exist between parent and child objects that you add to a policy. These restrictions can cause problems with deleting data on the parent object. If you experience job errors or failures while deleting data on a parent object, delete the child object’s data first. To set up this workaround, remove the child object from the policy and reconfigure it as a top-level object positioned before the parent object.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_example.png)

Example

 
| Problem | Solution |
| --- | --- |
| The Case object is positioned as a child of the Contact object. Case records prevent the associated Contact records from being deleted. | Configure the Case object as a top-level object, and position it before the Contact object. Case records no longer prevent Contact records from being deleted. |
| ![Case object positioned as a child of Contact object](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/data_protection_and_privacy/images/contact_case_config_1.png) | ![Case object positioned as a top level object before Contact](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/data_protection_and_privacy/images/contact_case_config_2.png) |

## Republish policies after editing them

When you edit a policy’s name, description, run schedule, or policy-level deletion settings, the changes take effect only after you republish the policy. Whenever you finish updating a policy, click **Publish** on the policy details page.

## Be careful when canceling in-progress jobs

If you cancel a job that’s already in progress, any processed records remain in their updated state. Some records may be modified or unrecoverable from the Recycle Bin, depending on your policy configuration and the amount of data that was processed.

## Considerations for deleting policies

You can delete active policies from the Privacy Policies page, so be careful not to delete policies that are scheduled to run. You can’t delete RTBF policies that have RTBF requests associated with them.