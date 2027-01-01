---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 611543beb40cb8ebe1a46cf7b8fd4e076d29d50260c9af106140c25de60b0fa9
title: Import and Manage Contacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_contacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_contacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69639c9aa8e7b1518e2fee3944c3e13524c3360102caf0600b4319c54aaf76c3
description: Use contacts in Marketing Cloud Engagement to view and interact with MobileConnect-related contact information.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Import and Manage Contacts

Use contacts in Marketing Cloud Engagement to view and interact with MobileConnect-related contact information.

The primary number for a contact is the mobile number that was most recently imported for that contact. Contacts uses a system table to store this information along with an automatically incremented identity column used for the primary key. Add attributes for your contacts to include custom information for sending messages. The information in this system table can't be queried or exported.

## Primary Number

Outbound messages send only to the primary mobile number. Outbound messages sent in response to incoming messages go to the mobile number that sent the message.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note MobileConnect prevents duplicate sends to a mobile number that is associated with multiple contacts. For example, if four contacts in a list have the same mobile number, MobileConnect delivers only one message to the device.

## Contact Builder

Contact Builder provides greater control over the contact information available to MobileConnect.

- Use Contact Builder to determine which information MobileConnect can access and to manage the data relationships for your attribute groups and data extensions.
- Send a message to the contacts in a data extension created in Contact Builder. When you create a message in MobileConnect, select the data extension to send to.

- **[MobileConnect Demographics Table](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_demographics_table.htm&release=264.0.0&type=5)**  
    Descriptions of the fields of the demographics table in MobileConnect.
- **[Import Contacts to a Standard List or All Contacts](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_import_contacts_to_a_standard_list_or_all_contacts.htm&release=264.0.0&type=5)**  
    You can import contacts to a standard list or into all contacts in MobileConnect.
- **[Create Contacts Manually](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_create_contacts_manually.htm&release=264.0.0&type=5)**  
    Create MobileConnect contacts manually.
- **[Create a Filtered List of Contacts](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_create_a_filtered_list_of_contacts.htm&release=264.0.0&type=5)**  
    A filtered list contains contacts based on their demographic or interest data, such as ZIP code, income, products purchased, or birth date. In Marketing Cloud Engagement, use a filtered list to send SMS messages to a specific audience. You can also use a filtered list to create a suppression list to exclude a specific audience from SMS message sends.
- **[Manage Filtered Lists in MobileConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_manage_filtered_lists.htm&release=264.0.0&type=5)**  
    Edit filters, refresh contacts, duplicate or delete a list, or export contacts in Marketing Cloud Engagement.
- **[Manage Standard Lists in MobileConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_manage_standard_lists.htm&release=264.0.0&type=5)**  
    Under Manage, you can add contacts to a standard list, delete a standard list, and export contacts from a standard list in Marketing Cloud Engagement.
- **[Automatic Opt-outs](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_automatic_opt_outs.htm&release=264.0.0&type=5)**  
    Some US wireless carriers produce a daily carrier deactivation file, which contains phone numbers that were deactivated from their network or ported from one carrier to another. Each day, Marketing Cloud Engagementautomatically opts these phone numbers out of active SMS and MMS subscriptions.

#### See Also

- [Get Started in MobileConnect](https://help.salesforce.com/s/articleView?id=mktg.mc_moc_getting_started_with_mobileconnect.htm&release=264.0.0&type=5 "A list of essential tasks to help you get started using MobileConnect.")