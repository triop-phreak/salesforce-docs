---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f96717e4947d44569392d10a28e11262c4590db3669f5e3d85871efe94856866
title: Configure Marketing Cloud Engagement for Safety Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/safety_cloud_and_marketing_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.safety_cloud_and_marketing_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a62400d61ca2428a03684f50c842b81f18db444bffc2a6306400974b2db7451
description: You can use Marketing Cloud Engagement to send confirmation and status update emails with Safety Cloud. The Health Verification record status spurs email generation.
products:
  - Salesforce Platform
release: "264"
---
# Configure Marketing Cloud Engagement for Safety Cloud

You can use Marketing Cloud Engagement to send confirmation and status update emails with Safety Cloud. The Health Verification record status spurs email generation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

To send confirmation and status update emails, you must configure Engagement with your org.

Configuring Engagement involves these tasks:

- Creating an installed package within Engagement.
- Adding the Marketing Cloud Engagement API as a Salesforce Authentication Provider.
- Adding the callback URL to your Engagement Package and Authenticate.
- Preparing to send COVID-19 Health Verification notifications to Safety Cloud customers.
- Configuring Occasion Email Mapping records for the send definitions configured in Engagement.
- Scheduling the confirmation and verification emails.

- **[Set up Marketing Cloud Engagement for the Safety Cloud Package](https://help.salesforce.com/s/articleView?id=service.vaccine_packages_mc_setup_hv.htm&release=264.0.0&type=5)**  
    If you plan to use Marketing Cloud Engagement to send initial confirmation and status update emails, create an installed package in Engagement and set up the Marketing Cloud Engagement API.

#### See Also

- [Set up Marketing Cloud Engagement for the Safety Cloud Package](https://help.salesforce.com/s/articleView?id=service.vaccine_packages_mc_setup_hv.htm&release=264.0.0&type=5 "If you plan to use Marketing Cloud Engagement to send initial confirmation and status update emails, create an installed package in Engagement and set up the Marketing Cloud Engagement API.")