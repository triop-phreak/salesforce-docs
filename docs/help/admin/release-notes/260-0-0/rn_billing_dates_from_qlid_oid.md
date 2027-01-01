---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9aa9eefb6bc0fea51bc806b175c9f0ec2644add2c5d84e99b8bb5fc3b214ec59
title: Align Billing Dates with Order Item Detail and Quote Line Detail Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_billing_dates_from_qlid_oid.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_dates_from_qlid_oid.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 936413dd33fc4459af81ea651a9fefb762129dcaa5785f00e806b7e6c46598f0
description: Get precise billing for orders and quotes that have multiple start and end periods. Billing prioritizes the start and end dates found on Quote Line Detail and Order Item Detail records. If no dates are specified on the detail records, then Billing uses the dates from the parent order or quote item.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Align Billing Dates with Order Item Detail and Quote Line Detail Records

Get precise billing for orders and quotes that have multiple start and end periods. Billing prioritizes the start and end dates found on Quote Line Detail and Order Item Detail records. If no dates are specified on the detail records, then Billing uses the dates from the parent order or quote item.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Advanced or Revenue Cloud Billing license.

#### See Also

- [_Salesforce Help_: Generated Billing Schedule Details](https://help.salesforce.com/s/articleView?id=ind.billing_view_billing_sched_group.htm&language=en_US)