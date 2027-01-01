---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0a521de23ca7b15bf52a660d4f07614513ff23088251846d3f6bca11759fe46
title: Get Started with Shield Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/shield_ext_get_started.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.shield_ext_get_started.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c9cdbc9ea2bf65ac9176e3960bc1aabed2f4074e2b1f1966f3f1437b7e9776b
description: Shield Extension provides comprehensive tools to analyze Salesforce field encryption options, review data retention policies, and explore field history for enhanced data security.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Get Started with Shield Extension

Shield Extension provides comprehensive tools to analyze Salesforce field encryption options, review data retention policies, and explore field history for enhanced data security.

- Shield Extension enables a Salesforce Administrator to:
    - Select encryption wish list fields and run an analysis against them, allowing you to see if they comply with or go against the Salesforce rules for encryption at the platform level.
    - Review and compare the platform encryption analysis results against each field’s data classification level. This helps determine the next steps for each of the fields.
    - Schedule analysis and snapshots on a daily, weekly, or monthly basis.
    - Estimate field usage to drive security tech debt prioritization decisions.
    - Encrypt fields using Salesforce Shield Platform Encryption directly from within the Platform Encryption Analyzer tab.
    - View and update your Salesforce org’s history retention policies within Salesforce Shield Field Audit Trail.
    - View and update field history tracking in a centralized place against each field’s data classification level.
    - View history changes on tracked fields at the record level in several ways, including Over Time, By Field, or By User.
    - Export views and results to a CSV file for review outside of Shield Extension, or to retain the data for future reporting needs.
- Shield Extension supports the use of keyboard navigation for all of its features.
- The process for upgrading Shield Extension is identical to installing Shield Extension.

Shield Extension Permission Sets

Secure has permission sets that assign users different levels of access to tabs and functionality. To assign permissions, add any of the permission sets below to a user account:

- Shield Extension Super User: Provides full access to all Shield Extension and features.
- Shield Extension Field Audit Trail User: Grants access to both the History Retention Policy Manager and Field History Explorer tabs.
- Shield Extension Field Audit Trail User - Field History Explorer: Grants access to the Field History Explorer tab.
- Shield Extension Field Audit Trail User - History Retention Policy Manager: Grants access to the History Retention Policy Manager tab.
- Shield Extension View Platform Encryption Analysis Tab: Allows access to view the Platform Encryption Analyzer tab.
- Shield Extension Modify Config: Grants the ability to modify all options on the Config tab.
- Shield Extension Platform Encryption Analyst: Grants the ability to run an analysis on the Platform Encryption Analyzer tab.

Shield Extension Feature Tabs

- Platform Encryption Analyzer: Provides a detailed analysis on which fields can be encrypted, states why they can or cannot be encrypted, and displays the current encryption status for them.
- History Retention Policy Manager: Provides an interface which summarizes data classification and field tracking information to enable the configuration of field change history retention.
- Field History Explorer: Displays the change history for a specified field if tracking is enabled.
- Shield Extension Configuration: Contains the configuration options for Shield Extension.

- **[Install Shield Extension](https://help.salesforce.com/s/articleView?id=platform.shield_ext_install.htm&release=264.0.0&type=5)**  
    Analyze and encrypt Salesforce fields to enhance data security and compliance. Shield Extension helps you manage and monitor data history and retention policies for comprehensive auditing and control.
- **[Shield Extension Configuration](https://help.salesforce.com/s/articleView?id=platform.shield_ext_config_tab.htm&release=264.0.0&type=5)**  
    The Shield Extension Config tab contains configuration options for the Shield Extension. Users with the appropriate permissions can modify various settings such as encryption fields and analysis scheduling.
- **[Add Lightning Components to Secure](https://help.salesforce.com/s/articleView?id=platform.shield_ext_add_lightning.htm&release=264.0.0&type=5)**  
    Integrate security features and functionalities into Salesforce record pages by adding Lightning components. Improve the security posture of your Salesforce instance by using components that make security-related data easily accessible and manageable right from the record pages.
- **[Add Visualforce Pages to Secure and Page Layouts](https://help.salesforce.com/s/articleView?id=platform.shield_ext_add_visualforce.htm&release=264.0.0&type=5)**  
    Enhance the functionality and security of your Salesforce environment by adding Visualforce pages. Create custom user interfaces tailored to your business that improve user experience and operational efficiency.
- **[Update the Batch Configuration Custom Metadata Type](https://help.salesforce.com/s/articleView?id=platform.sc_shield_ext_configure_batch.htm&release=264.0.0&type=5)**  
    Batch Configuration Custom Metadata Type is included with Secure to handle issues that rise with certain Managed Package features within larger Salesforce orgs. Enabling the Custom Metadata Type with unique configurations enable, for example, specific jobs to finish without timeout errors, or load pages faster in some apps.
- **[Shield Extension Tabs](https://help.salesforce.com/s/articleView?id=platform.shield_ext_feature_tab_fields.htm&release=264.0.0&type=5)**  
    Feature tabs provide a framework for maintaining data integrity and confidentiality within Salesforce. Understand which fields are displayed on the Shield Extension tabs.
- **[Elevated Permissions for Non-Admin Users in Shield Extension](https://help.salesforce.com/s/articleView?id=platform.shield_ext_perms_non_admin.htm&release=264.0.0&type=5)**  
    Let non-admin users access and manage certain features and functionalities that are typically restricted to administrators.
- **[Troubleshooting Batch Configuration in Shield Extension](https://help.salesforce.com/s/articleView?id=platform.shield_ext_troubleshooting_batch_config.htm&release=264.0.0&type=5)**  
    If you encounter issues while using the Shield Extension, there are some troubleshooting batch configurations that can sometimes help you.