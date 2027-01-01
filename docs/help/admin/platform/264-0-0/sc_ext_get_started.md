---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28e8ad9b58dddddc148af6e2f7312077cfa457b823b47e9357820fa36a050eed
title: Getting Started with Security Center Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/sc_ext_get_started.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.sc_ext_get_started.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7682cd202a856da75a6ef81138465ece50653a75c1770869cd0737a1972a78e
description: Security Center Extension is a useful Salesforce admin tool. It assists admins in classifying data, looking at and improving their security, and managing permissions and alerts. The Security Center Extension has features to compare security settings with best practices, learn about changes to the settings, and schedule regular analysis. It also has detailed views and customizable alerts.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Getting Started with Security Center Extension

Security Center Extension is a useful Salesforce admin tool. It assists admins in classifying data, looking at and improving their security, and managing permissions and alerts. The Security Center Extension has features to compare security settings with best practices, learn about changes to the settings, and schedule regular analysis. It also has detailed views and customizable alerts.

Security Center Extension enables a Salesforce admin to:

- Perform Data Classification by assigning default or custom levels and categories to all fields within the org and view real time data classification progress.
- Rapidly review overall security posture within Salesforce.
- Compare existing security settings against recommended best practices.
- Gain insights on how to improve security posture by making configuration updates within Salesforce.
- See which Salesforce users, profiles, permission sets, and permission set groups have what levels of access to objects and fields, as well as a separate view for Permissions.
- Schedule analysis and snapshots on a daily, weekly, or monthly basis.
- Estimate field usage to drive security tech debt prioritization decisions.
- Receive customized alerts based on key security findings.
- Export views and results to a CSV file for review outside of Security Center Extension, or to retain the data for future reporting needs.

## Security Center Permission Sets

Security Center Extension has permission sets that assign users different levels of access to tabs and functionality.

To assign permissions, add any of these permission sets to a user account:

- Security Center Extension Who Sees What Explorer: Grants access to the Who Sees What tab.
- Security Center Extension Security Insights Policy Manager: Manage policies within Security Center Extension, including dismissing results in Security Insights.
- Security Center Extension Super User: Provides full access to all Own Secure tabs and features.
- Security Center Extension Security Insights Manager: Grants access to the Security Insights tab.
- Security Center Extension View Data Classification Tab: Allows access to view the Data Classification tab.
- Security Center Extension Data Classifier: Grants the ability to apply Data Classification levels to fields.
- Security Center Extension Modify Config: Grants the ability to modify all options on the Config tab.

## Security Center Extension Feature Tabs

Access the Security Center Extension’s features through one of these tabs:

- Security Insights: Analyzes and provides risk scores for an org's Salesforce security posture, highlighting‌ risky configurations.
- Data Classification: Provides the ability to classify fields within an org to identify sensitive information that requires protection, based on regulatory or security policies.
- Who Sees What Explorer: Displays detailed information about the security posture of the org from both a data access and permissions perspective.
- Security Center Extension Config: Contains the configuration options for Security Center Extension.

- **[Install the Security Center Extension](https://help.salesforce.com/s/articleView?id=platform.sc_ext_install.htm&release=264.0.0&type=5)**  
    The Security Center Extension is a managed package. Use the standard process for installing a managed package.
- **[Security Center Extension Configuration](https://help.salesforce.com/s/articleView?id=platform.sc_ext_config_tab.htm&release=264.0.0&type=5)**  
    The Security Center Extension Config tab contains configuration options for the Security Center Extension. Users with the appropriate permissions can manage settings and configurations so that the extension operates according to the organization's specific security requirements and preferences.
- **[Elevated Permissions for Non-Admin Users in Security Center Extension](https://help.salesforce.com/s/articleView?id=platform.sc_ext_perms_non_admin.htm&release=264.0.0&type=5)**  
    Let non-admin users access and manage certain features and functionalities that are typically restricted to administrators.
- **[Security Center Extension Tabs](https://help.salesforce.com/s/articleView?id=platform.sc_ext_feature_tab_fields.htm&release=264.0.0&type=5)**  
    Feature tabs provide a framework for maintaining data integrity and confidentiality within Salesforce. Understand which fields are displayed on the Security Center Extension tabs.
- **[Update the Batch Configuration Custom Metadata Type](https://help.salesforce.com/s/articleView?id=platform.sc_shield_ext_configure_batch.htm&release=264.0.0&type=5)**  
    Batch Configuration Custom Metadata Type is included with Secure to handle issues that rise with certain Managed Package features within larger Salesforce orgs. Enabling the Custom Metadata Type with unique configurations enable, for example, specific jobs to finish without timeout errors, or load pages faster in some apps.
- **[Troubleshooting Security Insights in Security Center Extension](https://help.salesforce.com/s/articleView?id=platform.sc_ext_faq_security_insights.htm&release=264.0.0&type=5)**  
    If you have issues with Security Insights in the Security Center Extension, there are some troubleshooting tips that can sometimes help.
- **[Troubleshooting Who Sees What Explorer in Security Center Extension](https://help.salesforce.com/s/articleView?id=platform.sc_ext_faq_wsw.htm&release=264.0.0&type=5)**  
    If you have issues with Who Sees What Explorer in the Security Center Extension, there are some troubleshooting tips that can sometimes help.
- **[Troubleshooting Batch Configuration in Security Center Extension](https://help.salesforce.com/s/articleView?id=platform.sc_ext_troubleshooting_batch_config.htm&release=264.0.0&type=5)**  
    If you encounter issues while using the Security Center Extension, there are some troubleshooting batch configurations that can sometimes help you.