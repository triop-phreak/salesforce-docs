---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7263d9e05bd5acbd012cce89131a105b5e2a726b6569087c9e1e34c085ff8602
title: Create a Filtered List of Contacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_create_a_filtered_list_of_contacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_create_a_filtered_list_of_contacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6d86542135327c362b0a6cbe580b03171481dc1f1bc1f6022806668fc7184e7
description: A filtered list contains contacts based on their demographic or interest data, such as ZIP code, income, products purchased, or birth date. In Marketing Cloud Engagement, use a filtered list to send SMS messages to a specific audience. You can also use a filtered list to create a suppression list to exclude a specific audience from SMS message sends.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Filtered List of Contacts

A filtered list contains contacts based on their demographic or interest data, such as ZIP code, income, products purchased, or birth date. In Marketing Cloud Engagement, use a filtered list to send SMS messages to a specific audience. You can also use a filtered list to create a suppression list to exclude a specific audience from SMS message sends.

1. To open Contacts within MobileConnect, click **Manage**.
2. Click **Lists**, and then click **Create List**.
3. Select the filtered list method.
4. Select the starting population. You can also select all contacts.
5. To add MobileConnect attributes, navigate to the MobileConnect Demographics **Attributes** folders.
6. Drag the MobileConnect attribute into the **Filter**.
7. Set the filter operator and value.
8. Repeat for any additional attributes to add to the filter.
9. To switch attributes within the filter, click the **AND** dropdown. AND means that contacts must meet all the conditions to be included in the filtered list. OR means that contacts must meet any one of the conditions.
10. Drag attributes to rearrange. To set up AND or OR values for those attributes within the larger AND or OR value, click the rectangles next to those attributes.
11. Save the filter.
12. Enter a name and select the format for the list.
13. Save the list.

#### See Also

- [Manage Filtered Lists in MobileConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_manage_filtered_lists.htm&release=264.0.0&type=5 "Edit filters, refresh contacts, duplicate or delete a list, or export contacts in Marketing Cloud Engagement.")