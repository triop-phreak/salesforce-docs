---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 048b59b6453cab07ea36a2a5e0a1f5bbda693a48ad3a4b22f7de674b75f66731
title: Track Email Fragment Usage Across Your Field Team
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_lsc_customer_engagement_email_fragment_usage_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_email_fragment_usage_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3ae197671e2529fd914f86896e2bc8f22e718e36ceb28baa10251ca64f7f9b2
description: See which email fragments your sales reps include when corresponding with healthcare professionals (HCPs). Report on fragment usage across email templates, products, and time periods to measure content effectiveness. Sending an email generates a Life Science Email Fragment record for each included fragment, capturing a snapshot of that fragment's version and content. Subsequent edits to a fragment don't affect existing tracking records, so you always have an accurate, auditable history of what your reps communicated.
products:
  - Cross Cloud
release: "264"
---
# Track Email Fragment Usage Across Your Field Team

See which email fragments your sales reps include when corresponding with healthcare professionals (HCPs). Report on fragment usage across email templates, products, and time periods to measure content effectiveness. Sending an email generates a Life Science Email Fragment record for each included fragment, capturing a snapshot of that fragment's version and content. Subsequent edits to a fragment don't affect existing tracking records, so you always have an accurate, auditable history of what your reps communicated.

**Where:** This feature is available in:

- Lightning Experience in Enterprise and Unlimited editions with the Life Sciences Cloud license and the Life Sciences Cloud for Customer Engagement add-on license, and where the Life Sciences Cloud for Customer Engagement managed package is installed.
- Life Sciences Cloud mobile app for iOS (iPad only).

**When:** This feature is available starting the week of October 5, 2026.

**How:** From the Admin Console, select **Email**, and then select **Email Settings**. Under Tracking Settings, select **Track email fragment usage**. To use fragment tracking on the mobile app, set up an object metadata cache configuration for the Life Science Email Fragment object with this SOQL Filter Condition: `CreatedDate = TOMORROW`. On the object metadata cache configuration for Life Science Email Template Fragment, set the Attachment Download Method to **Cache**.

#### See Also

- [_Salesforce Help_: Manage and Share Email Fragments](https://help.salesforce.com/s/articleView?id=ind.lsc_email_manage_fragments.htm&language=en_US)
- [_Salesforce Help_: Mobile App Configuration for Emails](https://help.salesforce.com/s/articleView?id=ind.lsc_email_dbschema_metadata.htm&language=en_US)