---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d69dee6f1bced8be24ce3c6eaed6ebc5eec09f111a3d522559962cfb16203bba
title: Grant Access to Shield
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shield_access_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shield_access_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98ac09f2bd02e2bc03fa4b69024fd4696ae327be7f09b49eda625750bb546d7b
description: Manage user access to individual Shield products by assigning user permissions.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Grant Access to Shield

Manage user access to individual Shield products by assigning user permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Salesforce Shield, Event Monitoring, Field Audit Trail, or Shield Platform Encryption add-on license.</td></tr></tbody></table>

## General Access for the Shield App

If you grant your users access to either Data Detect, Event Monitoring, or Shield Platform Encryption, then they can view the Shield app by default. Review special considerations for Data Detect and Field Audit Trail.

## Grant View-Only Access to the Shield App

To grant view-only access to the Shield app, assign users the View Shield App Pages permission. This option is useful for auditors or other limited users who need visibility into your Shield implementation. Users with this permission can view all Shield app pages except for Data Detect, and they can also use Field Audit Trail's Field History Explorer. They can’t change any Shield settings or configurations.

## Access Data Detect

See [Grant User Access to Data Detect](https://help.salesforce.com/s/articleView?id=xcloud.data_detect_perm_setup.htm&release=264.0.0&type=5 "Give users access to all policy actions, such as editing policies or viewing all records related to a Data Detect job session.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note To view the Data Detect page within the Shield app, users need the Data Detect user permission. Without it, the page's content isn't visible.

## Access Event Monitoring

See [Enable Access to Event Monitoring](https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_enable.htm&release=264.0.0&type=5 "You can set user access to Event Monitoring through profiles and permission sets.").

## Access Field Audit Trail

- To view archived data, users need the View All Data user permission.
- To configure Field History Tracking for a given object, users need Edit access for that object.
- To access Field History Explorer, users need the View Shield App Pages permission, unless they already have the user permissions associated with a different Shield product. Field History Explorer is available only within the Shield app.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note The results that a user sees when viewing a record’s field history are limited to the user’s object Read access. For example, if a user lacks Read access for the Contact object, then Contact fields are excluded from the record search results.

## Access Shield Platform Encryption

See [Which User Permissions Does Shield Platform Encryption Require?](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_permissions.htm&release=264.0.0&type=5 "Assign permissions to users according to their roles regarding encryption and key management. Some users need permission to select data for encryption, while other users require combinations of permissions to work with certificates or key material. Enable these permissions for user profiles just like you do for any other user permission.").