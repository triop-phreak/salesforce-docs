---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39f034e54535144e8a3bd62a774e873bfa17bfee859958f8032809227509a6b7
title: Configure Safety Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/safety_cloud_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.safety_cloud_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab3deb0348f7a2ec66f30eb6271280d276d3184c25a43a1651245e47929b418a
description: As an org admin, you can configure Safety Cloud to handle your organization’s health verification and communication needs. Work with your Events team and your Health and Safety team to understand the communications and health and safety protocols for your geography.
products:
  - Salesforce Platform
release: "264"
---
# Configure Safety Cloud

As an org admin, you can configure Safety Cloud to handle your organization’s health verification and communication needs. Work with your Events team and your Health and Safety team to understand the communications and health and safety protocols for your geography.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- **[User Authorization](https://help.salesforce.com/s/articleView?id=service.safety_cloud_user_auth.htm&release=264.0.0&type=5)**  
    Users assigned to the `Safety Cloud Admin` PermisssionSetGroup can manage Safety Cloud configurations.
- **[Set Up Events with Occasions](https://help.salesforce.com/s/articleView?id=service.safety_cloud_occasions_intro.htm&release=264.0.0&type=5)**  
    Safety Cloud comes with an Occasion Object data model that allows you to create Health Verification configurations specific to an event.
- **[Customize the Health Verification Pages](https://help.salesforce.com/s/articleView?id=service.vaccine_packages_hv_pages_setup.htm&release=264.0.0&type=5)**  
    Edit the text, fields, privacy and legal attestations, and images in your Health Verification Form LWC pages.
- **[Allocate Space to the Cache Org Partition](https://help.salesforce.com/s/articleView?id=service.vaccine_packages_allocate_org_cache_hv.htm&release=264.0.0&type=5)**  
    When you set up the Health Verification package, we create a platform cache org partition with 3 MB called HealthVerification in the safetycloud namespace. The Health Verification package uses the cache to improve the performance of status look-ups. Depending on your data volume, usage patterns, and performance requirements, you can allocate more space to the cache org partition.
- **[Create Consent Records with an Apex Job for Customer Health Verification Form](https://help.salesforce.com/s/articleView?id=service.vaccine_packages_create_consent_records_hv.htm&release=264.0.0&type=5)**  
    With a scheduled Apex job, you can regularly create consent records for the COVID-19 health verifications that are generated after a customer completes the COVID-19 health verification form. Simply schedule the job, and it runs at the specified time when new health verification records are created.
- **[Delete Health Verification Attachments and Health Card Records Automatically with an Apex Job](https://help.salesforce.com/s/articleView?id=service.vaccine_packages_delete_hv_attachments.htm&release=264.0.0&type=5)**  
    Help keep customers’ personal health information private and safe by regularly deleting verification files and Health Card records. Simply schedule the job, and it runs at the specified time.
- **[Prepare Your Team to Review COVID-19 Health Verification Requests](https://help.salesforce.com/s/articleView?id=service.vaccine_packages_setup_health_ver.htm&release=264.0.0&type=5)**  
    Assign permissions to your support agents and assign agents to the Health Verification and Needs Review queues.
- **[The Wellness Questionnaire and Health Verification](https://help.salesforce.com/s/articleView?id=service.safety_cloud_wellness_questionnaire_intro.htm&release=264.0.0&type=5)**  
    Safety Cloud comes with a preconfigured survey called the Wellness Questionnaire. You can use the Wellness Questionnaire as part of your organization's Health Verification strategy to screen event registrants for cold or flu-like symptoms associated with COVID-19.
- **[Health Card QR Code Verification](https://help.salesforce.com/s/articleView?id=service.vaccine_packages_health_card_qrcode_hv.htm&release=264.0.0&type=5)**  
    With SMART Health Cards, individuals can keep copies of their vaccination and lab test result records on hand and share their information with others if they choose. Safety Cloud provides Health Verification from a Health Card QR code.
- **[Configure Marketing Cloud Engagement for Safety Cloud](https://help.salesforce.com/s/articleView?id=service.safety_cloud_and_marketing_cloud.htm&release=264.0.0&type=5)**  
    You can use Marketing Cloud Engagement to send confirmation and status update emails with Safety Cloud. The Health Verification record status spurs email generation.