---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 407e1d3acf6f3594bc3e1c686c584af8056ec52d9152d2379c33cd819052dd43
title: Plan Your Salesforce Backup Strategy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_restore_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_restore_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e701c719558f56f359707e361097f61cd72f1116079ec9da8283f6b8d132d3f
description: To create high-value and time-efficient policies, make a plan for identifying and prioritizing the data that you want to back up. Then make sure that users have access to the objects that store data and build your backup policy in batches.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Plan Your Salesforce Backup Strategy

To create high-value and time-efficient policies, make a plan for identifying and prioritizing the data that you want to back up. Then make sure that users have access to the objects that store data and build your backup policy in batches.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Backup &amp; Recover add-on license.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Salesforce Backup. Read about Backup & Recover in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

Follow these tips to make the most of your team’s time, increase your successful backup rate, and spend less time fine-tuning your backup policy.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note The file storage pricing for Salesforce Backup is calculated at 10% of the actual GB used. For example, if an org stores 100 GB of files in Salesforce Backup, the "effective storage" GB that's charged to the customer is 10 GB.

## Identify and Prioritize the Data That You Want to Back Up

Most customers have specific goals for backing up data. Some customers want to keep backups for security purposes, while others aim to meet compliance requirements for certain categories of data, such as health data. Whatever your goals, it’s important to know what information is most important to your security and compliance posture.

Talk with your team to identify high, medium, and low-priority data for backup. Then identify and list the objects that contain that data.

## Give Authorized Users Access to Object

The Salesforce Backup app respects object access rules and only acts on objects that you have access to. Without full object access, backups don’t complete or aren’t available for restoration later. Most backup and restore issues stem from incorrect object access settings.

After you have a prioritized list of objects, make sure that integration users have access to them.

- Assign read access to all objects that you plan to back up.
- Make sure that you meet all special access rules. For example, some objects are only available in specific products or when features within those products are enabled. Review the Special Access Rules section of the object reference documentation for the licenses, permissions, and preferences that each object requires.
- Custom objects, including custom objects in managed packages, must be available site-wide.

Users must have all levels of access before an object can be backed up. See the Special Access section on each object’s entry in the [Object Reference for the Salesforce Platform](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm) guide.

To confirm and modify object access, use the Object Manager and Profile pages in Setup along with the User Licenses related list on the Company Information page.

## Follow Up After You Restore Data

As you plan what data to back up, it’s a good idea to set aside time to review the data after you restore it. Evaluating restored data not only helps you validate your backup strategy, but it also helps you stay on top of important data cleansing and maintenance tasks.

For example, you can back up and restore share object data. If you changed your share settings between the time that a share object was backed up and restored, restoring that share object can introduce unwanted object access settings. After you restore shared objects, revisit those objects’ manual sharing settings or Apex share settings and verify that they adhere to your current object access policies.