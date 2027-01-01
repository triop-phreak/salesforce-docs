---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b040e16a27c189847c9a2d7326fd7beaca636ef0d8f757cc6d67d634b67f8a51
title: Personalization Account Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_personalization_account_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_personalization_account_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9f5632132c98ae181c42042984a5ecc6c5689df410fe91ea0733c2ee2e0394f
description: During your Marketing Cloud Personalization implementation, your development and marketing teams work with your Salesforce account manager to configure the Personalization account settings for your organization. Within those settings, you define and configure your data model and integration setup. You can then access and adjust key configurations.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Personalization Account Settings

During your Marketing Cloud Personalization implementation, your development and marketing teams work with your Salesforce account manager to configure the Personalization account settings for your organization. Within those settings, you define and configure your data model and integration setup. You can then access and adjust key configurations.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)

Note Configuring the Personalization account settings requires Administrator permissions.

- **[Personalization Datasets](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_datasets.htm&release=264.0.0&type=5)**  
    Marketing Cloud Personalization datasets are collections of events, catalog configurations, and user profiles that keep your Personalization data separate and organized. Within your Personalization account, you can set up multiple datasets. Data within one dataset is separate from data in other datasets so that you can analyze customer engagement differently.
- **[Personalization IP Addresses](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_personalization_ip_addresses.htm&release=264.0.0&type=5)**  
    Marketing Cloud Personalization uses several IP addresses that you can flag to allow access for security reasons, or to exclude from data consumption tracking.
- **[Personalization API Tokens](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_api_tokens.htm&release=264.0.0&type=5)**  
    Marketing Cloud Personalization uses API tokens to authenticate and authorize all API requests to Personalization's REST API.
- **[View the Personalization Audit Log](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_audit_log_viewing.htm&release=264.0.0&type=5)**  
    Administrators can use Marketing Cloud Personalization’s Audit Log to view access and activity records in support of compliance and investigation efforts. The Audit Log includes events related to authentication, user management, API token management, campaigns, templates, catalog configurations, and other activity for a dataset.
- **[Block Internal Traffic from Logs](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_logs_blocking_internal_traffic.htm&release=264.0.0&type=5)**  
    You can block internal traffic and behavior from Marketing Cloud Personalization’s logs. For example, you can block internal users who log in to your customer's portals, such Customer Success employees logging in for training. Blocking is by user ID, which can differ from username and email address.