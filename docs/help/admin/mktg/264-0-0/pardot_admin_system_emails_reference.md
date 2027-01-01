---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f69e83cc8e8e0499d9f81d4de462787d114ed103573b9967607683f41a4df44
title: System Emails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_admin_system_emails_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_system_emails_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f480f7e121b19f9dd361e3336b59d6cd05843c1396d1e13ad69a651b062b6bc8
description: Admins can see a log of all system email notifications for the past 14 days.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# System Emails

Admins can see a log of all system email notifications for the past 14 days.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note System emails are not the same as prospect alerts. You cannot change system emails in your notification preferences.

To view the log, go to **Admin** | **System Emails**.

Have your email administrator add the Account Engagement sending IP address to your allowlist to make sure that system emails make it to your inbox. For more information, see [Why am I not receiving system emails?](https://help.salesforce.com/s/articleView?id=000381494&type=1&language=en_US)

## Available System Emails

 
| Scenario | Users Notified |
| --- | --- |
| Reaching database limit | All admins |
| Failed (unverified) connector | All admins |
| Dynamic list or segmentation rule created | Initiating user |
| Automation preview | Initiating user |
| Table actions applied to more than 200 objects | Initiating user |
| Prospect merge | Initiating user |
| Send Salesforce campaign to a marketing list | Initiating user |
| Export | Initiating user |
| Import | Initiating user |
| List split | Initiating user |
| Email Rendering Preview complete | Initiating user |
| IP activation | Initiating user |
| Engagement program failed to start | Initiating user |
| Engagement program started | Initiating user |
| Monthly Inactive Engagement Program report | All admins and initiating user |