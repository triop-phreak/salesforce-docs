---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12eeb315d0b76bda383387155a95482836475bbccab7e2ece4fd9106c5dd0834
title: Financial Deal Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_deals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_deals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52628a883ea83cfa22ec9d6e3bb93059d288f7ff38f5eb246e42b7e0288234ee
description: Track and manage a financial deal lifecycle. By using the Financial Deal Management data model, deal teams can manage every aspect of deal-related information and take advantage of compliant, role-based data sharing options. They can create new financial deal records that specify a deal’s stage, status, probability of deal success, and more. And to maintain compliance, they can share deal records that contain confidential information only with relevant stakeholders.
products:
  - Financial Services
release: "264"
---
# Financial Deal Management

Track and manage a financial deal lifecycle. By using the Financial Deal Management data model, deal teams can manage every aspect of deal-related information and take advantage of compliant, role-based data sharing options. They can create new financial deal records that specify a deal’s stage, status, probability of deal success, and more. And to maintain compliance, they can share deal records that contain confidential information only with relevant stakeholders.

![Financial Services Cloud data model diagram for financial deals showing relationships between objects.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/deal_management/fsc_deal_management_data_model.png)

## Explore and Learn

Watch this video to understand how Financial Deal Management works for Financial Services Cloud.

If you aren’t able to watch the view in full screen, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/play_btn.png) Financial Deal Management for Financial Services Cloud](https://salesforce.vidyard.com/watch/xrcLTp1GZD7juz5ydXtKvb).

- **[Enable and Configure Financial Deals](https://help.salesforce.com/s/articleView?id=ind.fsc_enable_config_deal_management.htm&release=264.0.0&type=5)**  
    To enable the financial deal management feature in your Salesforce org, enable the Deal Management setting.
- **[Configure Sharing Settings for Financial Deals](https://help.salesforce.com/s/articleView?id=ind.fsc_share_financial_deal_settings.htm&release=264.0.0&type=5)**  
    Give your users access to financial deals using Salesforce data sharing features such as organization-wide defaults, role hierarchy, and rules. Like all standard objects, the Grant Access Using Hierarchies option is enabled for the Financial Deal object. As a result, users in a role hierarchy have access to financial deals for all users that are below them. To prevent users from gaining automatic access to financial deals owned by or shared with their subordinates in the hierarchy, disable the Role Hierarchy-Based Sharing for Deal Management setting. You can’t disable this option from the Organization-Wide Defaults list on the Sharing Settings page.
- **[Work with Financial Deals](https://help.salesforce.com/s/articleView?id=ind.fsc_work_with_financial_deals.htm&release=264.0.0&type=5)**  
    With Financial Deal Management data model, deal teams can take detailed meeting notes, specify the confidentiality level of a deal, its status, the probability of it closing successfully, and more. To maintain compliance, deal teams can also share notes that contain confidential information only with relevant stakeholders.