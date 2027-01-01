---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b83700a2c50cf0d690ca6e96961611cc4504bd4e56e87ba34d387344836c3a36
title: Defining Your Audience for Email Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/suites_define_audience.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.suites_define_audience.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d922f3f89193124c1814901a1798def3c3d009da35e8f4406f22dec14eba58f
description: Salesforce Suites give you more than one way to send an email to a list, and each way defines its audience differently. Knowing which one you’re in explains what you see when you pick your recipients.
products:
  - Cross Cloud
release: "264"
---
# Defining Your Audience for Email Lists

Salesforce Suites give you more than one way to send an email to a list, and each way defines its audience differently. Knowing which one you’re in explains what you see when you pick your recipients.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Free</strong>, <strong>Starter</strong>, and <strong>Pro Suite</strong> Editions.</td></tr></tbody></table>

Use this table to find the right starting point for sending an email.

  
| **When You Want To…** | **Your Audience Comes From…** | **Start Here…** |
| --- | --- | --- |
| Send a sales email to a group of leads | The filtered Leads list view itself | The Leads list view in the Sales app |
| Send a sales email to a group of contacts | The filtered Contacts list view itself | The Contacts list view in the Sales app |
| Send a marketing email to a list of leads | An Actionable List | The Leads list view in the Marketing app |
| Send a marketing email to a list of contacts | An Actionable List | The Contacts list view in the Marketing app or the List Sends tab |
| Send a marketing email as part of a campaign | A segment | The campaign record in the Marketing app |

You can access the List Sends composer from different starting points. Once in the List Sends composer, choose which Actionable List to send your message to in Step 2. For most starting points, the dropdown defaults to lists of contacts. To send your message to a list of leads, start from a Leads list view.

![Step 2 of the List Sends Composer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/easy/images/suites_send_email_composer_step_2.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-easy-264-0-0-production-enus/7638e939-fc89-49c3-8082-595abccf7b47/images/icon_note.png)

Note Because the Sales app and the Marketing app send emails using different mechanisms, your recipient options look different depending on which type of email you’re sending or from where you start your email. For example, when creating a marketing list email from the List Sends tab, you can only select a contact-based actionable list. These differences are expected.