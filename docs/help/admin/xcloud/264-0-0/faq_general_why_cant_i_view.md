---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c87d383b28adee1f4e25bdbce842bfd3c6714f9f927bd746403f5c72e928277a
title: Why Can't I View Salesforce Popup Windows Such as Lookup Dialogs and Help Pages?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/faq_general_why_cant_i_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.faq_general_why_cant_i_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bcc7e2854e35072639b8f011dfbdfaa411c3243837000ecf5c4ab11dd482bd5
description: Test your browser’s popup blocker settings. If the settings are configured for maximum security, you can’t view any popup windows within Salesforce, including popups that provide necessary functionality.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Why Can't I View Salesforce Popup Windows Such as Lookup Dialogs and Help Pages?

Test your browser’s popup blocker settings. If the settings are configured for maximum security, you can’t view any popup windows within Salesforce, including popups that provide necessary functionality.

For example, maximum security settings block calendar popup for choosing a date on an activity, lookup dialogs for selecting a record, and Help pages.

To allow popup windows for Salesforce, add Salesforce as a trusted site within your browser's popup blocker settings. Consult the help for your browser for specific instructions.

Some browser add-ons, like the Google toolbar, also have popup blocking. Consult your software documentation on those products for details on how to configure them to allow popup windows from Salesforce.

To test your popup settings:

1. From your personal settings, enter Reminders in the Quick Find box, then select **Activity Reminders**. No results? Enter Personal Information in the Quick Find box, then select **Personal Information**.
2. Click **Open a Test Reminder**.