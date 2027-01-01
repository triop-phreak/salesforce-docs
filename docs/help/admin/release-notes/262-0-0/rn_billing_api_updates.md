---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0cd3457bbac18bd0e7752cb443dd73abf4cafdf57a7d57110533046f7cfd250
title: Simplified Payloads for Create Standalone Billing Schedules API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_billing_api_updates.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_api_updates.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 390637f669cf21cac7c429e945ed12054f781610da6fe930e416823b5e86956b
description: Your developers can now use the enhanced Create Standalone Billing Schedules API to pass minimal, intent-based requests for these operations—amendments to billing frequency, end date, field, price, and quantity, renewals, and cancellations. If you don't pass the data for required Billing fields such as unit price and total price in case of amendments, Billing can now automatically compute these details based on historical transaction context or billing schedule group ID.
products:
  - Cross Cloud
release: "262"
---
# Simplified Payloads for Create Standalone Billing Schedules API

Your developers can now use the enhanced Create Standalone Billing Schedules API to pass minimal, intent-based requests for these operations—amendments to billing frequency, end date, field, price, and quantity, renewals, and cancellations. If you don't pass the data for required Billing fields such as unit price and total price in case of amendments, Billing can now automatically compute these details based on historical transaction context or billing schedule group ID.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note These operations are supported only in Revenue Cloud Billing and aren’t recommended for use in an integrated Salesforce org with Revenue Cloud Advanced and Revenue Cloud Billing. In an integrated org, continue to use asset and order-based amendment processes.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Billing license.

#### See Also

- [Changed Connect REST API in Billing](https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_changed_connect_rest_apis.htm&release=262.0.0&type=5 "The Create Standalone Billing Schedules API now supports simplified data exchange. Whether you are performing a price amendment or renewal, you can send high-level request details while the system manages the granular billing adjustments. You can also change billing frequencies mid-subscription, including shifts from annual to monthly terms, directly at the billing schedule group level. This enhancement handles complex proration and calculates the correct billing period amounts when pricing and billing frequencies differ.")
- [_Revenue Cloud Developer Guide_: Create Standalone Billing Schedules API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_create_billing_schedules_from_any_transaction.htm)