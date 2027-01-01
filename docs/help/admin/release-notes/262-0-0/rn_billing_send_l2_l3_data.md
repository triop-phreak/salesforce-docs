---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d5bb9aff612525e18cceabd08034eb99dc0b8471fcbf8bac3fb60db64c200a9
title: Send Level 2 and Level 3 Data for Payments Made Through Apex Adapters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_billing_send_l2_l3_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_send_l2_l3_data.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cefdcfc8d164befb6790f1c891274c225b709db8e93148420fe0e07e079380f9
description: You can now include Level 2 and Level 3 enhanced data in your payment requests to payment gateways. This feature enables Billing to pass detailed transaction information, such as line items, shipping details, and tax metadata, directly to payment gateways through Apex adapters. When the payments batch engine runs, it automatically includes the enhanced metadata in the payment gateway logs. By providing this granular data, your business can qualify for lower interchange fees for transactions.
products:
  - Cross Cloud
release: "262"
---
# Send Level 2 and Level 3 Data for Payments Made Through Apex Adapters

You can now include Level 2 and Level 3 enhanced data in your payment requests to payment gateways. This feature enables Billing to pass detailed transaction information, such as line items, shipping details, and tax metadata, directly to payment gateways through Apex adapters. When the payments batch engine runs, it automatically includes the enhanced metadata in the payment gateway logs. By providing this granular data, your business can qualify for lower interchange fees for transactions.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Billing license.

**Who:** To send level 2 and level 3 payment data, you need the Payment Admin or the Payment Operations User permission set.

**How:** In Setup, find and select **Billing Settings**, and then turn on L2 and L3 Data Support.

#### See Also

- [_Salesforce Help_: Send Level 2 and Level 3 Payment Data via Your Payment Gateways](https://help.salesforce.com/s/articleView?id=ind.billing_send_l2_l3_data.htm&language=en_US)