---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32f5add8af14ecb4acd45bbbcf16a842e0af99e1d98f6c6c5c13665c9401198d
title: Shield Extension Tabs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/shield_ext_feature_tab_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.shield_ext_feature_tab_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32f1efcbf861952edbe7f6f71aacf6047a592506811848d2a3256f7255e85a16
description: Feature tabs provide a framework for maintaining data integrity and confidentiality within Salesforce. Understand which fields are displayed on the Shield Extension tabs.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Shield Extension Tabs

Feature tabs provide a framework for maintaining data integrity and confidentiality within Salesforce. Understand which fields are displayed on the Shield Extension tabs.

## Platform Encryption Analyzer

Displays fields that apply to Shield Platform Encryption. The following fields are ignored:

- Fields that do not contain sensitive information.
- Application and platform configuration settings that do not contain sensitive information.
- Fields Salesforce does not provide encryption support for, such as:
    - Data Type: RecordTypeID
    - Data Type: AutoNumber
    - Data Type: Non-sensitive Lookups
    - Data Type: Non-sensitive Master-detail
    - Data Type: Hierarchy
    - Object: Custom Settings
    - Object: Custom Metadata
    - Object: Platform Events

## History Retention Policy Manager

- Displays fields that are supported by the Shield Field Audit Trail.
- Displays objects with fields that can be tracked from the Setup menu.