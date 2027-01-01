---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af49aec64f5cbd750c8c974c0dadd68a5055a95a846ee3830cd10b0a424f868f
title: Create a Filtered List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_create_filtered_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_create_filtered_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0efcffe9f80aa597c244f2e6ca9777e3a276e870599860ae3ebba43877dcd3f4
description: A filtered list is a list of contacts who are filtered based on their demographic or interest data, such as ZIP code, income, products purchased, or birth date. In MobilePush for Marketing Cloud Engagement, you can use a filtered list to send push messages to a specific audience based on their demographics, such as age, gender, or interests.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Filtered List

A filtered list is a list of contacts who are filtered based on their demographic or interest data, such as ZIP code, income, products purchased, or birth date. In MobilePush for Marketing Cloud Engagement, you can use a filtered list to send push messages to a specific audience based on their demographics, such as age, gender, or interests.

1. To open Contacts within MobilePush, click **Manage**
2. Click **Lists**.
3. Click **Create List**.
4. Select the filtered list method.
5. Navigate to a MobilePush Demographics attribute within the **Attributes** folders.
6. Drag the MobilePush attribute into the **Filter**.
7. Set the filter operator and value. For example, enter ZIP Code equals 46202 to target subscribers from a section of Indianapolis.
8. Repeat for any additional attributes to add to the filter.
9. To switch between AND and OR for the attributes within the filter, click the **AND** dropdown. AND means that contacts must meet all the conditions to be included in the filtered list. OR means that contacts must meet any one of the conditions.
10. Drag attributes to rearrange, and click the rectangles next to those attributes to set up AND or OR values for those attributes within the larger AND or OR value.
11. Click **Save & Build**.
12. Enter a name for the list.
13. Save the list.

#### See Also

- [Create a Filtered List Using Tags](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_create_a_filtered_list_using_tags.htm&release=264.0.0&type=5 "Select which tag values to filter a list by when you create a filtered list in MobilePush, just like you select attributes or data extension values. For example, select the tag hiking to send hiking-related messages to contacts. You can combine tags to send messages to combined groups of contacts. For example, send the same message to fishing and boating audiences who could be interested in the same content.")