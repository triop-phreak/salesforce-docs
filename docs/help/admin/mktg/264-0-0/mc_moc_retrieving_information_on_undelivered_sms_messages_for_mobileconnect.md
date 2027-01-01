---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5c923e6bcb32b99e34c56a0546e64f2dc0d9cfaf774ed4c5b28bcdd449de3cf
title: Review Undelivered Messages in MobileConnect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_retrieving_information_on_undelivered_sms_messages_for_mobileconnect.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_retrieving_information_on_undelivered_sms_messages_for_mobileconnect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7f7701127e414c7c9f1995d5d5058c5c6c0e0f259cc2212543ce1393011b0e3
description: Use a SQL query activity in Automation Studio to retrieve information about undelivered SMS messages. This information shows only messages that failed to reach the mobile device.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Review Undelivered Messages in MobileConnect

Use a SQL query activity in Automation Studio to retrieve information about undelivered SMS messages. This information shows only messages that failed to reach the mobile device.

Messages can fail to reach the device for these reasons:

- Mobile device is powered off
- User is out of range of cellular networks
- Number is for a landline
- Causes not related to Marketing Cloud Engagement

1. To hold the results of the SQL query activity, create a data extension.
2. Include these fields in your data extension:
    - MobileNumber, phone
    - Undeliverable, boolean
    - BounceCount, number
    - FirstBounceDate, date
    - HoldDate, date
3. Create a query activity with this syntax:
    
    `SELECT MobileNumber, Undeliverable, BounceCount, FirstBounceDate, HoldDate From       _UndeliverableSms Where BounceCount > 0`
4. To populate the data extension with the information from the UndeliverableSms data view, run the query activity.