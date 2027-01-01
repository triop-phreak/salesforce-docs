---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39c2a47dbf0a45eb947001811468675260736f12f3b8013c8abe7b6c654d1cb3
title: Email Template Territory Filtering Was Improved in the Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_lsc_customer_engagement_email_template_filtering.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_email_template_filtering.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9da3fb9b7404ba7231f6ffa71a1085ee76bea35b6569db1eb02542709b6befa
description: Life Sciences Customer Engagement now uses territory content template assignment records to connect email templates to their approved territories and sync metadata to the Life Sciences Cloud mobile app. This change filters email templates so that users see only the templates that are assigned to their current active territory. Previously, field users saw email templates from all territories in the mobile app.
products:
  - Cross Cloud
release: "262"
---
# Email Template Territory Filtering Was Improved in the Mobile App

Life Sciences Customer Engagement now uses territory content template assignment records to connect email templates to their approved territories and sync metadata to the Life Sciences Cloud mobile app. This change filters email templates so that users see only the templates that are assigned to their current active territory. Previously, field users saw email templates from all territories in the mobile app.

**Where:** Life Sciences Cloud mobile app for iOS (iPad only) in Enterprise and Unlimited editions with the Life Sciences Cloud license and the Life Sciences Cloud for Customer Engagement add-on license, and where the Life Sciences Cloud for Customer Engagement managed package is installed.

**When:** This change is available starting the week of May 25, 2026.

**How:** For email templates that were assigned to territories before the Summer '26 release, you must update territory assignments in one of these ways:

- Unassign all territories from each email template and then reassign them manually.
- Use an Apex script or a batch job to create corresponding territory content template assignment share records for each territory content template assignment.

Then, create an object metadata cache configuration for the territory content template assignment records to sync territory assignments to the Life Sciences Cloud mobile app.

For more information, contact Salesforce Customer Support.

#### See Also

- [_Salesforce Help_: Create Object Metadata Cache Configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&language=en_US)
- [_Salesforce Help_: Mobile App Configuration for Emails](https://help.salesforce.com/s/articleView?id=ind.lsc_email_dbschema_metadata.htm&language=en_US)