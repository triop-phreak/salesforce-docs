---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fb5187eac2424046dbe19d050ab0853f864006cbe49e9d359802335a706b443
title: Salesforce Backup Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/backup_restore_consideration.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.backup_restore_consideration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc425dd2c4845b3c7fd4e88ca8a08f3547aa4b54a4e554e291a7f981239fc445
description: Before you use Salesforce Backup, review these considerations.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Salesforce Backup Considerations

Before you use Salesforce Backup, review these considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Backup &amp; Recover add-on license.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Salesforce Backup. Read about Backup & Recover in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

Salesforce Backup doesn’t support certain objects.

- Objects that the Bulk API doesn't support
- Records stored in big objects
- Standard objects that don’t contain the CreatedDate, LastModifiedDate, and SystemModstamp [system fields](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/system_fields.htm), and the LoginDate field
    
    If you have all required permissions and access levels enabled for an object, but the backup log status shows `NOT_VISIBLE`, the object is likely missing one or more of these required fields.
- Light Application objects

Keep these other considerations in mind.

- When a record is updated, the original record ID is maintained. Only the changed fields are restored.
- When a record is deleted, a new record ID is created to restore that record.
- When restoring records, if Person Accounts is enabled in your org and a person account is related to a business account, the connective AccountContact relation record isn’t restored.
- If a custom object is part of a managed package that’s not site-wide, integration users must have the license for the object.
- Data is encrypted using TLS 1.3 or higher in transit and using AES-256 at rest.
- Backup and restore operations involve the integration user. If your backup policy includes fields encrypted with Classic Encryption, make sure that the integration user has the View Encrypted Data permission. If the View Encrypted Data permission isn't enabled, those fields’ contents aren’t accessible to the backup service. Their data isn’t backed up and can't be restored.
- Salesforce doesn't show the data consumption of security products to customers. To view your product's data consumption, contact Salesforce Support.