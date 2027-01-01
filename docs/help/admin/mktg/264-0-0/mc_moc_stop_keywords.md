---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c47da588197213d45651a9a62821b5c6b4a1f2c73d49663d55c433047716019a
title: STOP Keywords in MobileConnect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_stop_keywords.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_stop_keywords.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be1aecd8e610f21f052b9fd8baf1fed156d11e4bb8d52fd9e0a3f8b96064d209
description: Every Marketing Cloud Engagement account must have a STOP keyword so that people sending SMS messages to or receiving messages from the account can unsubscribe.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# STOP Keywords in MobileConnect

Every Marketing Cloud Engagement account must have a STOP keyword so that people sending SMS messages to or receiving messages from the account can unsubscribe.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note To see an example of a response to a STOP keyword, text STOP to 88769.

HELP or global STOP keywords created in Enterprise 2.0 top-level accounts apply to all business units within an organization using the same short or long code and satisfy regulatory compliance requirements.

Create as many STOP keywords as you need. For example, create STOP keywords in multiple languages.

Include this information in a STOP keyword response:

- A description of the program
- The sponsor of the program, which is generally your business's name
- Confirmation that the user will receive no future messages
- A method to reach customer support, such as email, toll-free phone number, or website

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_example.png)

Example

![STOP keyword example response](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/mc_marketing_cloud_overview/images/mobileconnect-stop-keyword-example-response.png)Text STOP to 88769 to see this example.

- **[Global STOP Keywords](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_default_stop_keywords.htm&release=264.0.0&type=5)**  
    MobileConnect automatically recognizes some keywords as STOP keywords: STOP, QUIT, CANCEL, END, UNSUBSCRIBE, REVOKE, and OPT OUT. If these words occur before the first space in a message, the user is immediately unsubscribed from all keywords associated with that code.
- **[Create a Custom STOP Keyword in MobileConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_create_a_custom_stop_keyword.htm&release=264.0.0&type=5)**  
    Create a custom STOP keyword for Marketing Cloud Engagement. This topic contains important legal information.
- **[Edit a Custom STOP Keyword in MobileConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_edit_a_custom_stop_keyword.htm&release=264.0.0&type=5)**  
    Edit a custom STOP keyword in Marketing Cloud Engagement.
- **[Delete a Custom STOP Keyword in MobileConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_delete_a_custom_stop_keyword.htm&release=264.0.0&type=5)**  
    Delete a custom STOP keyword in Marketing Cloud Engagement.