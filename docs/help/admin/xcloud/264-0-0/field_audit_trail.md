---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 094e9614c2f4e853d30700dfa61a24d408cac40a8a7edfaae52c24cb1580bdc7
title: Field Audit Trail
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/field_audit_trail.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.field_audit_trail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f6334e69f12a537ce7acd313e0ac1b518a7099db96d77c3add47f6619f72166
description: Field Audit Trail extends the capabilities of Field History Tracking, so you can keep field history data indefinitely. Use Field Audit Trail to maintain a comprehensive historical record of field changes (up to 200 tracked fields per object) and to ensure data integrity and compliance with industry standards. Field History Tracking data and Field Audit Trail data don’t count against your data storage limits.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Field Audit Trail

Field Audit Trail extends the capabilities of Field History Tracking, so you can keep field history data indefinitely. Use Field Audit Trail to maintain a comprehensive historical record of field changes (up to 200 tracked fields per object) and to ensure data integrity and compliance with industry standards. Field History Tracking data and Field Audit Trail data don’t count against your data storage limits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the purchase of Salesforce Shield or Field Audit Trail licenses.</td></tr></tbody></table>

To capture field history data by using Field Audit Trail, first turn on Field History Tracking for objects and for specific fields on those objects. When you enable Field History Tracking, changes that occur in tracked fields are recorded in the object’s related history object (for example, when you change an account field, those changes are saved in the AccountHistory object) and these changes appear on the object’s history related list. After you define and deploy a Field Audit Trail policy, Salesforce copies the field history from the object’s history list to the FieldHistoryArchive big object. The first copy takes a long time, because it saves the field history defined by your policy to the archive storage. Subsequent copies are faster, because they transfer only the changes since the last copy.

  
|   | Field History Tracking | Field Audit Trail |
| --- | --- | --- |
| Fields Tracked | Up to 20 per object | Up to 200 per object |
| Retention Period | 18–24 months | Until deleted |
| Storage | The object's history object | FieldHistoryArchive |
| Access | UI and API | API only |

The FieldHistoryArchive big object stores all archived field history changes. For each tracked object, you can also define a field history data retention policy in the HistoryRetentionPolicy object that specifies the number of months that you want to retain field history in your system. You can include these policies in both managed and unmanaged packages.

You can define field history retention policies for these objects:

- Accounts, including Person Accounts
- Assets
- Authorization Form Consent
- Campaigns
- Cases
- Communication Subscription Consent
- Contacts
- Contact Point Consent
- Contact Point Type Consent
- Contracts
- Contract Line Items
- Crisis
- Employee
- Employee Crisis Assessment
- Entitlements
- Individuals
- Internal Organization Unit
- Interaction Summary objects
- Leads
- Net Zero Cloud objects
- Opportunities
- Orders
- Order Products
- Party Consent
- Price Books
- Price Book Entries
- Products
- Service Appointments
- Service Contracts
- Solutions
- Work Orders
- Work Order Line Items
- Custom objects with field history tracking enabled

You can’t track these fields:

- Formula, roll-up summary, or auto-number fields
- Created By and Last Modified By
- The Expected Revenue field on opportunities
- The Master Solution Title or the Master Solution Details fields on solutions
- Long text fields
- Multiselect fields

Configure or modify your field history retention policies in Setup, or define and deploy them with Metadata API.

- Modify in Setup: Navigate to Setup, search for and select Field History Tracking, and configure or edit retention policies directly in the UI.
- Modify using Metadata API: Define the `FieldHistoryRetentionPolicy` on the `CustomObject` metadata type and deploy the updated XML file to your org.

After you configure or deploy your field history retention policy to a production environment, you can query Field Audit Trail entries stored on the FieldHistoryArchive big object. See [Query Batches of Archived Field History Data](https://help.salesforce.com/s/articleView?id=xcloud.field_audit_trail_query.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note When Field Audit Trail is turned on, Salesforce relates HistoryRetentionPolicy automatically to the supported objects. By default, Salesforce archives data after 18 months in production and after one month in sandboxes, and stores all archived data until you delete it. Salesforce doesn’t include the default retention policy when you retrieve the object’s definition through Metadata API. Salesforce retrieves only custom retention policies with the object definition.

When you delete field history archive data, use REST API, SOAP API, or Tooling API. If you delete a record in your production data, the delete cascades to the related history tracking records, but Salesforce doesn’t delete the history copied into the FieldHistoryArchive big object. For information about deleting data in FieldHistoryArchive, see [Delete Field History and Field Audit Trail Data](https://developer.salesforce.com/docs/atlas.en-us.field_history_retention.meta/field_history_retention/field_history_delete.htm).

For information about enabling Field Audit Trail, contact your Salesforce representative.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_tip.png)

Tip If you turn on Platform Encryption, previously archived data remains unencrypted. For example, let's say that your organization uses Field Audit Trail to define a data history retention policy for an account field, such as the phone number field. After you turn on Platform Encryption, Salesforce encrypts the phone number data in the account, as well as new phone number records and previous updates stored in the Account History related list. But phone number history data that's already archived in the FieldHistoryArchive big object remains stored without encryption. To encrypt previously archived data, contact Salesforce to encrypt and rearchive the stored field history data, and then delete the unencrypted archive.

- **[Query Batches of Archived Field History Data](https://help.salesforce.com/s/articleView?id=xcloud.field_audit_trail_query.htm&release=264.0.0&type=5)**  
    You can query Field Audit Trail entries stored on the `FieldHistoryArchive` object.

#### See Also

- [_Learning Map_: Shield Learning Map](https://shieldlearningmap.com)
- [_SOAP API Developer Guide_: FieldHistoryArchive](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_objects_fieldhistoryarchive.htm)
- [_Metadata API Developer Guide_: HistoryRetentionPolicy](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_historyretentionpolicy.htm)
- [_ISVforce Guide_: Use Managed Packages to Develop Your AppExchange Solution](https://developer.salesforce.com/docs/atlas.en-us.packagingGuide.meta/packagingGuide/managed_packaging_intro.htm)
- [_Lightning Platform SOQL and SOSL Reference_: SOQL with Archived Data](https://developer.salesforce.com/docs/atlas.en-us.field_history_retention.meta/field_history_retention/field_history_soql.htm)
- [_Big Objects Implementation Guide_: Async SOQL](https://developer.salesforce.com/docs/atlas.en-us.bigobjects.meta/bigobjects/async_query_overview.htm)
- [_Learn About Salesforce Shield_](https://help.salesforce.com/s/articleView?id=xcloud.shield_learning_map.htm&type=5&language=en_US)
- [_Field History Tracking Overview_](https://help.salesforce.com/s/articleView?id=xcloud.tracking_field_history.htm&type=5&language=en_US)