---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bacfe0421888e50234230acf69a7adf06cd7138959ade280fff9e137925ec2b
title: From Names in MobileConnect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_setting_the_from_name_for_your_mobileconnect_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_setting_the_from_name_for_your_mobileconnect_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4dfd7a22fc071914fe613b6c4d9002f56d3d3ea185bc2a9a1d41d5f1dc57f44
description: Set a personalized word instead of a code to send from Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# From Names in MobileConnect

Set a personalized word instead of a code to send from Marketing Cloud Engagement.

You can use a personalized word, called a From Name, in place of a long code. For example, if you use BRAND1 in place of your long code, recipients see BRAND1 instead of the long code that the message was sent from. From Names are limited to 11 or fewer characters, and you can only use one From Name value.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note Non-GSM characters aren’t supported in From Names.

Only use From Names for one-way outbound communication, such as alerts, updates, and notifications. Recipients can’t respond directly to messages sent via From Name. To receive a response, set up a separate short code and include that number in the message. To respond, the recipient manually sends a response to the short code that was included in the message.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note Outbound messages triggered through MobileConnect instead of Journey Builder append the From Name.

After you configure the From Name, all outbound messages sent from your account use this value. Outbound messages include both triggered sends and keyword responses. You can also set From Names at the level of a long code or a message. Code- or message-level From Names override account-level From Names. You can also set different From Names for the business units within an Enterprise 2.0 account.

To enable From Names for your account, contact your account executive. Character restrictions for From Names vary by location.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note On iOS devices, From Names display without spaces. iOS doesn't support two-character From Names.

From Names aren’t available in these countries and locations:

- Argentina
- Armenia
- Azerbaijan
- Belgium
- Benin
- Brazil
- Brunei
- Cameroon
- Canada
- Chad
- Chile
- China
- Colombia
- Costa Rica
- Dominican Republic
- Ecuador
- French Guiana
- Ghana
- Hungary
- Iraq
- Japan
- Kazakhstan
- Kiribati
- Libya
- Macedonia
- Madagascar
- Malaysia
- Mali
- Martinique
- Moldova
- Monaco
- New Zealand
- Paraguay
- Peru
- Réunion
- South Africa
- South Korea
- South Sudan
- Syria
- Taiwan
- Tanzania
- Trinidad & Tobago
- Tunisia
- United States
- Uruguay
- Venezuela
- Zambia

- **[Set the MobileConnect Account-Level From Name](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_set_account_level_from_name.htm&release=264.0.0&type=5)**  
    Set the account-level from name in Marketing Cloud Engagement.