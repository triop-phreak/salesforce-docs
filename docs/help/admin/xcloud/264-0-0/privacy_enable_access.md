---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0c4014b583fe64c48d6af067c9cf93cf21d7ac7a3cd5208dc8045cd810e93e0
title: Grant Access to Privacy Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/privacy_enable_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.privacy_enable_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d7fb6539957ff9d93413a3433f4d1d486200d07eced4c307214e0cd1a4ddfd0
description: You give users access to Privacy Center through user permissions. Users with the System Administrator profile have access to Salesforce Privacy Center by default. All other profiles require specific permissions. The specific permissions that you define for your users depend on user-access requirements and roles. Depending on your setup, some Privacy Center users require access to Salesforce consent data model objects or custom objects that you use for consent management.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Grant Access to Privacy Center

You give users access to Privacy Center through user permissions. Users with the System Administrator profile have access to Salesforce Privacy Center by default. All other profiles require specific permissions. The specific permissions that you define for your users depend on user-access requirements and roles. Depending on your setup, some Privacy Center users require access to Salesforce consent data model objects or custom objects that you use for consent management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited, </strong>and <strong>Developer</strong> Editions with the Privacy Center license.</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_tip.png)

Tip Permission sets are the easiest way to assign permissions to your users. You can complete the steps in this task with a single permission set that you assign to multiple users. To learn more, see these resources.

- [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&language=en_US)
- [Enable User Permissions in Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_app_perms.htm&language=en_US)
- [Enable Object Permissions in Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_objects_and_fields.htm&language=en_US)
- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US)

This topic applies to Privacy Center on the Salesforce Platform, released in Winter ’24. If you upgraded from Legacy Privacy Center, some users may still have the legacy permission set license Privacy Center User. The latest version of Privacy Center doesn’t require this permission set license. For the managed-package version of Privacy Center that uses Heroku for retention, see [Legacy Privacy Center: Satisfy Customer Requests and Data Privacy Laws](https://help.salesforce.com/s/articleView?id=xcloud.privacy_center.htm&release=264.0.0&type=5 "Manage components of data privacy law such as the General Data Protection Regulation (GDPR), and fulfill customer requests on how their personally identifiable information (PII) is stored, deleted, and transferred.").

Grant access to Privacy Center for users by completing these steps:

1. From Setup, enter Profiles in the Quick Find box, and then select **Profiles**.
2. Click **Edit** next to the profile that you want to update.
3. In Custom App Settings, select **Visible** for these apps:
    
    - Privacy Center (`standard__PrivacyCenterConsole`)
    - Agentforce in Privacy Center (`standard__TrustedServicesPrivacyAgent`)
4. In Tab Settings, select **Default On** for these tabs:
    
    - Data Stores
    - Global Consent
    - Privacy Hold Reasons
    - Privacy Holds
    - Privacy Job Session
    - Privacy Policies
    - Privacy Preference Manager
    - Privacy Requests
    - Privacy RTBF Request
5. In Administrative Permissions, turn on these permissions:
    
    - Manage Privacy Agent
    - View Privacy Agent
6. In General User Permissions, assign these permissions to your users:
    
    - Execute Data Subject Access Policies
    - Manage Data Subject Access Policies
    - Manage Global Consent
    - Manage Preference Manager
    - Manage Privacy Center Policies
    - Manage Privacy Center Retention Stores
    - Manage Privacy Hold
7. In Standard Object Permissions, select these objects to grant users Read, Create, Edit, and Delete operations:
    
    - Global Consent Definition
    - Privacy Consents
    - Privacy Hold Reasons
    - Privacy Holds
    - Privacy Job Session
    - Privacy Job Session Definition
    - Privacy Object Session
    - Privacy Policies
    - Privacy Processor Orchestrator
    - Privacy Requests
    - Privacy Retention Store Deletion Status
    - Privacy RTBF Request
    - Privacy Session Key
    - Privacy Session Queue
    - Privacy Session Record Failure
8. Save your changes.