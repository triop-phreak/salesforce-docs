---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfc257f5c7d7198b287b8d3009697fc41c5d10bf47606bb24d13e0e137029c68
title: Offline Feed File Extracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_offline_feed_file_extracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_offline_feed_file_extracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e89abcbb60524753782ba925a01db7ff5b9c0a204ee5bb5fb5358fb608f8f7b4
description: Offline feed files help the Point of Sale (POS) app function properly, where at least one online session is needed to download the required files.
products:
  - Commerce
release: "264"
---
# Offline Feed File Extracts

Offline feed files help the Point of Sale (POS) app function properly, where at least one online session is needed to download the required files.

Offline feed files help confirm the proper functioning of the POS app. To turn on offline capabilities, the POS app requires at least one online session to download the necessary files. Point of Sale generates these file extracts for the app upon the completion of a Full and Delta Product feed load. This process has now evolved to accommodate the inclusion of store prices in ‌offline functionality.

## Prerequisites

- Modern POS App Build: 9.0.1 or greater
- Platform Support: iPad
- Offline Support: Yes

- **[Scheduled Feed File Imports](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_scheduled_offline_feed_file_imports.htm&release=264.0.0&type=5)**  
    Scheduled feed file imports automatically generate offline extracts on a set schedule in Point of Sale CMS after product pricing changes.
- **[Offline Feed Files Configuration and Setup](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_offline_feed_file_configuration_and_setup.htm&release=264.0.0&type=5)**  
    Enable store pricing and schedule jobs and logs to your offline product feeds so that you can access them later in Point of Sale CMS.
- **[Offline Feed File Configuration Testing Steps](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_offline_feed_file_configuration_testing_steps.htm&release=264.0.0&type=5)**  
    Make sure of accurate product pricing in your Point of Sale (POS) app by following a series of validation steps.
- **[Frequently Asked Questions (FAQs)](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_offline_feed_file_frequently_asked_questions.htm&release=264.0.0&type=5)**  
    Get answers to common questions about offline extract and files in Point of Sale CMS