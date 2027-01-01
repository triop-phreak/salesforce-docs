---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 015ad65dda32f28cc028262117f9d53b8e8fc9ca1ec63d99d8bbde0323f19497
title: History Retention Policy Manager Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/shield_ext_history_retention.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.shield_ext_history_retention.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fd53d007e1884b4292c3ce5d0d9c6c44f1ffb4aa5204495e85019c07af8e962
description: Maintain compliance with data retention policies, manage field history tracking, and ensure sensitive data is properly monitored from the History Retention policy Manager tab.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# History Retention Policy Manager Tab

Maintain compliance with data retention policies, manage field history tracking, and ensure sensitive data is properly monitored from the History Retention policy Manager tab.

The History Retention Policy Manager tab allows users to:

- View an org’s history retention configuration within Salesforce Shield Field Audit Trail and apply updates to the metadata.
- Provides a centralized area for field history tracking of all supported objects.
- Identify sensitive fields using automated visual indicators.
- View previous snapshots of history retention policies for audit and compliance requests.

These columns provide tracking and retention information for individual objects:

- History Tracking Enabled?: Indicates if field history tracking is enabled at the object level.
- \# of Fields Tracked: Displays the number of fields for that object which are currently being tracked.
- Archive After (Months): After the specified number of months, information stored for this object is archived. Archive After range is 0 to 18 months.
- Archive Retention (Years): After the specified number of years, a reminder is sent to manually delete field change history data. Archive Retention range is 0 to 10 years.
- Grace Period (Days): This feature only applies to the initial archive. Grace days provide an administrator with extra time to prepare an Org prior to the initial archive of its data. Grace Period range is 0 to 10 days.
- Description: Provides a description for an object with Field History Tracking enabled.

Managing Objects with Secure

- To manage objects in Salesforce, users must go through a multi-step process to locate and make changes to a specific object. In Secure, the object names in the History Retention Policy Manager are links that take the user to a specific Field History screen.

- **[Turn On Field History Tracking](https://help.salesforce.com/s/articleView?id=platform.shield_ext_enable_field_history_tracking.htm&release=264.0.0&type=5)**  
    Field History Tracking helps ensure compliance, maintain data integrity, and enhance security by providing a detailed audit trail of changes to critical fields.
- **[Change History Retention Policies](https://help.salesforce.com/s/articleView?id=platform.shield_ext_modify_history_retention_policies.htm&release=264.0.0&type=5)**  
    History retention policies specify how long data is retained before being archived or deleted. There are ranges for each policy that you can change to fit your company's needs