---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b35cd1ed8e4770adbda728b6e1fbaa47f0502c9a3d77b06a89f2487f9e3b974
title: Drip Campaign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_30_day_drip_campaign_salesforce_reports_salesforce_data_extensions_and_automation_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_30_day_drip_campaign_salesforce_reports_salesforce_data_extensions_and_automation_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55023017fb9e36c9854f580009520cc8ad0cb2d1d61cef96b1382224b62e3ec1
description: This Marketing Cloud Connect tutorial shows how to use email send definitions and programs in Marketing Cloud Engagement to automate and schedule sends to Sales or Service Cloud reports and campaigns.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Drip Campaign

This Marketing Cloud Connect tutorial shows how to use email send definitions and programs in Marketing Cloud Engagement to automate and schedule sends to Sales or Service Cloud reports and campaigns.

Use this tutorial to create a drip campaign, a series of automated messages, to communicate with subscribers over an extended time. Use the messages to encourage subscriber participation in further actions or sales.

In this example, Northern Trail Outfitters (NTO), an outdoor gear store, manages customer relationships in Sales Cloud and sends emails in Engagement. NTO offers a 30-day free trial program and sends three emails about the program each day:

- A welcome email message to contacts who signed up for the program
- A follow-up email to contacts who signed up for the program 14 days ago.
- A follow-up email with a reminder about the trial expiration to contacts who signed up for the program 27 days ago.

NTO sends the emails automatically from Engagement, using Sales Cloud reports that filter contacts by corresponding dates.

1. **[Tutorial Prerequisites](https://help.salesforce.com/s/articleView?id=mktg.mc_co_tutorial_prerequisites.htm&release=264.0.0&type=5)**  
    Complete these prerequisites before starting the Marketing Cloud Connect for Marketing Cloud Engagement Drip Campaign tutorial.
2. **[Create a Report](https://help.salesforce.com/s/articleView?id=mktg.mc_co_create_reports.htm&release=264.0.0&type=5)**  
    Create reports to use in this Marketing Cloud Connect for Marketing Cloud Engagement tutorial for drip campaigns.
3. **[Create Salesforce Email Send Interactions](https://help.salesforce.com/s/articleView?id=mktg.mc_co_create_interactions.htm&release=264.0.0&type=5)**  
    Create Salesforce email send interactions to use in this Marketing Cloud Connect for Marketing Cloud Engagement tutorial for drip campaigns.
4. **[Create an Automation](https://help.salesforce.com/s/articleView?id=mktg.mc_co_create_automation.htm&release=264.0.0&type=5)**  
    Create an automation to use in this Marketing Cloud Connect for Marketing Cloud Engagement tutorial for drip campaigns.