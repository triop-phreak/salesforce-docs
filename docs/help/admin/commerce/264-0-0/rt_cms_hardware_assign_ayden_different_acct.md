---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8e7af82198a19cb0a06815f464986406a631a1551ac4158f9d8a85f6822675a
title: Set the Adyen Terminal to Different Merchant Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_assign_ayden_different_acct.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_assign_ayden_different_acct.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7a323d978e745e33f9f681d272dba6eba40c55a5ab6879f70cb5a5d4e5088bb
description: Reassign an Adyen terminal so that transactions are processed under the correct merchant account in Point of Sale.
products:
  - Commerce
release: "264"
---
# Set the Adyen Terminal to Different Merchant Account

Reassign an Adyen terminal so that transactions are processed under the correct merchant account in Point of Sale.

1. Gather the following details:
    1. Terminal Serial Number
    2. Current Account name to which the terminal is assigned to (for example: Retail Cloud)
    3. Account name to which you which we want the terminal reassigned to.
2. Reach out to support@adyen.com to switch the terminal with previous details.
3. Wait for confirmation from Adyen's team that the switch has been done.
4. Go to the admin menu on the **terminal > Config > Update**
5. This will reboot the terminal. Select **5** and **O** on the terminal to validate that the store ID is updated to match the latest assignment