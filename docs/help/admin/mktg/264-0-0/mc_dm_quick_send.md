---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ecc35ca0ce74934b3d6651bd3e73a11550f2c2c668481a24c854b17215312e5
title: Quick Send
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_quick_send.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_quick_send.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 511ff6153a29d14a74868041bbdac73ba6bb4064075a281b203b93b1568c13c6
description: Use Quick Send to personalize and send a single message to contacts, leads, or person accounts from throughout the Salesforce platform. Your access to email messages, SMS messages, or both depends on your organization's configuration.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Quick Send

Use Quick Send to personalize and send a single message to contacts, leads, or person accounts from throughout the Salesforce platform. Your access to email messages, SMS messages, or both depends on your organization's configuration.

There are two types of Quick Send workflows:

1. Audience First: Select the audience you want to target. Then, search for the content you want to send them.
2. Content First: Select the message you want to send. Then select the audience you want to target.

Each of the following workflows has different audience size considerations, and is designed to help you quickly distribute content to individuals or groups.

  
| Workflow Type | Workflow Name | Workflow |
| --- | --- | --- |
| Audience | Quick Send from Contacts, Leads, and Person Accounts | Send a message to one individual from a contact, lead, or person account record. |
| Audience | Quick Send from List Views | Send a message to between one and 75 individuals from a standard or custom list view. |
| Audience | Quick Send from Cases | Send a message to the primary contact, lead, or person account on a case from a case record. |
| Audience | Quick Send from Opportunities | Send a message to a contact associated with an opportunity from an opportunity record. |
| Content | Quick Send from Quick Send Messages | Send a message to one individual from a quick send message record. |
| Content | Bulk Quick Send from Quick Send Messages | Send a message to between one and 25,000 individuals from a quick send message record. |

If your organization configured collaborative content, there could be areas of the email or SMS message you can edit and personalize. If not, some messages don’t have anything to personalize. Even if you can’t personalize the message, you can still send it.

- **[Send a Message from a Contact, Lead, or Person Account Record](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_send_message_with_quick_send.htm&release=264.0.0&type=5)**  
    Send a single message to an individual from a contact, lead, or person account record.
- **[Send a Message from a List View](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_from_list.htm&release=264.0.0&type=5)**  
    Send a single message to up to 75 individuals at once from a contact or lead list view.
- **[Send a Message from a Case](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_from_case.htm&release=264.0.0&type=5)**  
    Send a single message to the primary contact or lead on a Case.
- **[Send a Message from a Quick Send Message Record](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_from_message_record.htm&release=264.0.0&type=5)**  
    Send a single message to a single contact, lead, or person account from a Quick Send Message Record.
- **[Send a Message from an Opportunity Record](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_qs_opportunity_record.htm&release=264.0.0&type=5)**  
    Send a single message from an opportunity record.
- **[Bulk Send a Message from a Quick Send Message Record](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_send_a_bulk_message_from_quick_send_message_records.htm&release=264.0.0&type=5)**  
    Send a single message to up to 100,000 contacts, leads, or person accounts from any Quick Send message record using Salesforce list views. SMS messages aren't available in Bulk Quick Send.
- **[Bulk Send a Message from a List View](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_bulk_send_from_list_view.htm&release=264.0.0&type=5)**  
    Business users can start a bulk Quick Send message directly from a contact, lead, or account list view. List views can contain up to 100,000 recipients, and they support audience-level user personalization.
- **[Review the Audience for a Bulk Quick Send Message](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_review_audience_for_bulk_quick_send_message.htm&release=264.0.0&type=5)**  
    By default, you can view the first 2,000 results of a list view when you create the list view. For Bulk Send, you can review all recipients before sending in the Bulk Send Audience component on the Bulk Send Batch records linked to the Bulk Send Job.
- **[View Send Errors for a Bulk Quick Send Message](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_view_send_errors_for_a_bulk_quick_send_message.htm&release=264.0.0&type=5)**  
    If something happens to prevent Distributed Marketing from adding an individual to a journey, you can review errors on a record-by-record basis. For example, errors can happen if an individual is missing an email address or SMS mobile phone number.
- **[Set Default Personalization for a Quick Send Message](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_set_default_personalization_qs_message.htm&release=264.0.0&type=5)**  
    Default personalizations allow you to streamline your Distributed Marketing experience by creating default customizations for Quick Send messages. You can modify these customizations for individual recipients before sending through any of the Quick Send workflows you can access.
- **[Schedule a Quick Send Message](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_schedule_quick_send_message.htm&release=264.0.0&type=5)**  
    Schedule a single or bulk send Quick Send message. Messages are scheduled in your time zone and must be scheduled at least 5 minutes in the future. You can cancel a send up to 5 minutes before the scheduled time.