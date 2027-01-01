---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e728613794fa7ca5ac0924ae80a5cbd8c4459cc567b536061dcb0275f5cb211
title: Keywords and Codes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_managing_keywords_on_short_and_long_codes_in_your_mobileconnect_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_managing_keywords_on_short_and_long_codes_in_your_mobileconnect_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77303989321ee0791121960113abf62f413ef09717061cb676b5567c026e1987
description: Use codes and keywords to conduct SMS and MMS sends in MobileConnect.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Keywords and Codes

Use codes and keywords to conduct SMS and MMS sends in MobileConnect.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note Keywords created at a business unit level, whether parent or child, remain available only to that business unit.

Use a short code to send and receive SMS messages within the United States; use a short or long code in other countries. Short codes are specific to a country, but you can use long codes to reach multiple countries, depending on the region.

Use a keyword as the indicator to conduct SMS and MMS message exchanges between your account and mobile devices. MobileConnect recognizes the content occurring before the first space of an inbound SMS or MMS messages as the keyword. For example, MobileConnect recognizes ADD as the keyword in the incoming SMS message: Add me to the list.

Non-GSM keywords can be used in MobileConnect messages. For example, 중지 is Korean for STOP and is a common keyword for marketers using the Korean language. Support for non-GSM keywords depends individual carriers and varies from country to country. MobileConnect cannot guarantee that all carriers in a market support all types of non-GSM keywords.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note This feature is not available for U.S. short codes.

- **[View or Delete Keywords in MobileConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_view_or_delete_keywords.htm&release=264.0.0&type=5)**  
    View or delete a keyword in Marketing Cloud Engagement.
- **[Create a Keyword in MobileConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_create_a_new_keyword.htm&release=264.0.0&type=5)**  
    Create a keyword between two and 25 characters long in Marketing CloudMobileConnect.
- **[Change Enabled Countries in MobileConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_change_enabled_countries.htm&release=264.0.0&type=5)**  
    Change the countries in which the short or long code is enabled in Marketing Cloud MobileConnect.
- **[Create Custom Code Error Messages in MobileConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_create_custom_code_error_messages.htm&release=264.0.0&type=5)**  
    Create a custom error message in place of the standard messages in MobileConnect.