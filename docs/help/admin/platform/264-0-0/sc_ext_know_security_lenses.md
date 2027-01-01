---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d46adf503611cec2490dd253e6907f32ca3a117baa909050ac1100d9ddeea086
title: Security Insights Lenses in Secure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/sc_ext_know_security_lenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.sc_ext_know_security_lenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1941462fcb61308075be4cbb4b92e6e5be46b9c4449467105be356d710c973d3
description: The Security Insight lenses display a collection of insights, each of which identifies potential risks in the configuration. Customize the UI of the lenses according to your needs. Your customizations are saved for future sessions.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Security Insights Lenses in Secure

The Security Insight lenses display a collection of insights, each of which identifies potential risks in the configuration. Customize the UI of the lenses according to your needs. Your customizations are saved for future sessions.

## Data Protection & Classification Lens

The "Data Protection & Classification" lens is for understanding what types of sensitive information are stored within Salesforce and what is being done to protect it. This lens integrates with Data Classification and the Platform Encryption Analyzer to both gather and present information.

![Data Protection and Classification lens](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/sc_ext_insights_data_protection_classification.png)

## Access Control (Authentication) Lens

This lens focuses on the areas of Salesforce related to security. This includes Non-Compliant Password Settings, is based on internal health checks, and other user statistics that could be high-risk or helpful from an informational perspective.

![Access Control lens](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/sc_ext_insights_data_access_control.png)

## Security Model (Authorization) Lens

This lens category analyzes what users have access to and which types of data within Salesforce. Secure analyzes some of the high-risk system permissions regarding data authorization, including powerful profiles, permission sets, and check a user’s access to reports.

![Security Model lens](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/sc_ext_insights_security_model.png)

## Integration Lens

This lens highlights insights related to external resources and the risks they pose to an org's security.

![Integration lens](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/sc_ext_insights_integration.png)

## Data Loss Prevention Lens

The Data Loss Prevention lens is focused on preventing data loss, by highlighting access to high-risk fields and objects. This lens provides a UI for Salesforce Shield Field Audit Trail, if available, and enables the user to configure the History Retention Policies for information stored within the Salesforce org.

![Data Loss Prevention lens](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/sc_ext_insights_data_loss_prevention.png)

## Monitoring Lens

The Monitoring lens displays event monitoring information, such as objects that should be monitored and user activity logs within an org.

![Monitoring lens](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/sc_ext_insights_monitoring.png)

## Customizing the Lens UI

The Customize icon allows you to rearrange and resize insights. Click the icon to enable insight customization. When enabled, insights can be rearranged by dragging and dropping them into new positions, and small arrows appear in the bottom-right corner to allow for resizing. A “Saving Layout” message is displayed to indicate that changes are being saved.

All insights within Security Insights can be rearranged to meet a user’s needs. The custom layout is saved for the specific user for future sessions.