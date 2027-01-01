---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82b4171684b896772e531327120d4add846df5a841d2e3625673f13588c20fb0
title: View Offline Register Logs in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_reports_offline_register_logs.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_reports_offline_register_logs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2f44b5f42a2d0b3dfe25286083d95a64ea91465278d0cdd7839a0517f0a327d
description: Access vital information about network connectivity mode changes in the the Point of Sale (POS) app. See the time that the offline or online switch happens, what the reason for the offline switch is, and any additional details of the offline switch.
products:
  - Commerce
release: "264"
---
# View Offline Register Logs in Point of Sale

Access vital information about network connectivity mode changes in the the Point of Sale (POS) app. See the time that the offline or online switch happens, what the reason for the offline switch is, and any additional details of the offline switch.

As part of improving offline switch transparency, the POS app now logs the vitals of all network connectivity mode switches. These offline logs are saved locally and then synced to CMS after the POS app is back online.

## Prerequisites

- Modern POS App Build: 7.15.5 and later
- Platform Support: iPhone & iPad
- Offline Support: yes

## Offline Switches on POS App

Currently, there are three main reasons for offline switches on the POS app:

- Manual Switch
    - Manual switches can be initiated if the user presses the "Offline Mode" deep link in the hamburger menu and selects the "Offline Mode" if choosing a network mode.
- ![Select either Auto or Offline Network Mode](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_network_mode.png)
- No Local Network
    - No local network occurs if the POS register isn't connected to any Wi-Fi or cellular network.
- Health Check Failure
    - Health check failure occurs if the POS app is connected to a network but is unable to connect to the PS cloud server. If this happens, the specific backend API endpoint that resulted in this offline switch will be logged as part of the offline vitals.

## Accessing Offline Register Logs in Point of Sale CMS

View Offline Register Logs in Point of Sale CMS on the Register List page or the Reporting and Analytics page. Use the permissions you have for this.

### For Register List

1. Verify you have the Register permission. [Learn More](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_user_management.htm&release=264.0.0&type=5 "Customize users in CMS to control access to reports, configurations, and other features within a company.")
2. In CMS, go to **Store Management > Registers**.
3. Select "**Offline Vitals Log**" under **Contextual Link** on the right side.![The Offline Vitals Logs option in the Registers section of Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_register_list.png)

### For Reporting and Analytics

1. Verify you have the **Analytics**, **Analytics Report**, and **Register** permissions. [Learn More](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_user_management.htm&release=264.0.0&type=5 "Customize users in CMS to control access to reports, configurations, and other features within a company.")
2. In Point of Sale CMS, go to **Store Management > Reporting and Analytics > Offline Register Logs**.![The Offline Register Logs option in the Reporting and Analytics section of Retail Cloud CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_analytics_offline\)logs.png)

### View Offline Register Logs

After you've accessed the report, customize it by adjusting the search filter. You can refine results by editing **Store ID**, **Register ID**, and **Date/Time**. The listed logs include details such as the reason for going offline and a descriptive explanation.

![The POS Vitals report screen in Point of Sale CMS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_reports_pos_voitals_logs.png)