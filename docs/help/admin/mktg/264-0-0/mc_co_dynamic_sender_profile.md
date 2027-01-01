---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36cb6a0ec74fe5ec66dd6844915720e055c24272f7bd12227e8075131c5e308c
title: Dynamic Sender Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_dynamic_sender_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_dynamic_sender_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90af59f8f6e39d48544575b268fa3cb2a2dc6f868c4342a64f6abbf402de2b4c
description: With Marketing Cloud Connect for Marketing Cloud Engagement, map Salesforce attributes with Engagement preference attributes. Send emails to reports or campaigns from multiple email addresses using sender profiles.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Dynamic Sender Profile

With Marketing Cloud Connect for Marketing Cloud Engagement, map Salesforce attributes with Engagement preference attributes. Send emails to reports or campaigns from multiple email addresses using sender profiles.

Send Classifications are user-specified email parameter templates that allow you to pre-define a delivery profile, sender profile, and CAN-SPAM classification. Send classifications are reusable, and are combined with content and audience information to quickly create email sends. A sender profile is a record where you specify the from-information for a send in a central location. The sender profile reuses that information across multiple sends, without needing to select it each time.

For example, a Northern Trail Outfitters marketer wants to create personalized email sends to their contacts using the names of specific customer service representatives. While the content of the send is the same for all recipients, the marketer wants the From Name to be customized for each recipient. The marketer creates FromName and FromEmail attributes in Engagement for the customers to hold the From information they want to include in the send. These attributes correspond to fields in the Sales Cloud. Then the marketer creates a sender profile that uses AMPscript to dynamically pull information from the subscriber attributes populated by Sales Cloud information. If no attribute information is present, the sender profile uses system default information.

To use dynamic sender profiles with Marketing Cloud Connect, create and map attributes across clouds, and build a sender profile with those attributes. When sending the email, override the default sender profile with the custom sender profile you created.

#### See Also

- [Map Attribute Fields](https://help.salesforce.com/s/articleView?id=mktg.mc_co_map_attribute_fields.htm&release=264.0.0&type=5 "To personalize communications, map Sales Cloud Contact, Lead, and Account objects in Marketing Cloud Engagement to share attributes across the clouds and enable personalization for Marketing Cloud Connect communications. Multi-org doesn’t support Web Collect or custom field and attribute mapping.")
- [Send Classifications for Marketing Cloud Email](https://help.salesforce.com/s/articleView?id=mktg.mc_es_send_classifications.htm&language=en_US)
- [Profile and Preference Attributes in Marketing Cloud](https://help.salesforce.com/s/articleView?id=mktg.mc_es_profile_pref_attributes.htm&language=en_US)
- [Send Email Messages from Multiple Addresses Via Sender Profiles and Data Extensions](https://help.salesforce.com/s/articleView?id=mktg.mc_es_send_emails_from_multiple_addresses.htm&language=en_US)
- [Introduction to Programmatic Marketing Content](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/programmatic-content-overview.html)