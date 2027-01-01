---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4eb5a8e724b9fbe7f625b45c80121620ceab41c974bcea261e588fbe88895b3
title: Volunteers for Salesforce Feature Telemetry
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/v4s_feature_telemetry.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.v4s_feature_telemetry.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53bfec9a481e7401058063f942238053e1cce5adc51654a0be40a6f8d31e7d3a
description: Volunteers for Salesforce Feature Telemetry collects feature and usage metrics when customers use our products. These metrics give Salesforce.org valuable insights into how our customers are using Volunteers for Salesforce. We use this information to understand usage and adoption of various Volunteers for Salesforce features.
products:
  - Nonprofit
release: "264"
---
# Volunteers for Salesforce Feature Telemetry

Volunteers for Salesforce Feature Telemetry collects feature and usage metrics when customers use our products. These metrics give Salesforce.org valuable insights into how our customers are using Volunteers for Salesforce. We use this information to understand usage and adoption of various Volunteers for Salesforce features.

We do not collect personally identifiable information through V4S Feature Telemetry. The only information we collect is related to what features an organization enables.

Three data types can be collected: Boolean (true/false), Integer (a whole number), and Date (MM/YY). We currently collect Boolean and Integer data. V4S Feature Telemetry is collected during the push upgrade process.

Here’s a list of data we’re currently collecting:

- Count of Campaigns that have Volunteer Jobs associated with them
- Count of Contacts with Volunteer Last Web Signup Date field populated
- Count of Contacts with Volunteer Last Web Signup Date within 365 days
- Count of Volunteer Jobs created within 365 days
- Count of Volunteer Jobs where Display on Website checkbox is checked
- Count of all Volunteer Shifts
- Count of Volunteer Shifts created within 365 days
- Count of Job Recurrence Schedules
- Is Grant Guest Users Update Access enabled

To give you a better picture of what the data looks like, here’s a sample telemetry record:

![Screenshot of Feature Parameter that details which data is being collected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/v4stelemetryscreenshot.png)

For information about your privacy and how feature management works, read:

- [Salesforce.Org Privacy Policy](https://www.salesforce.org/legal-information/privacy-policy/)
- [Salesforce Feature Management](https://developer.salesforce.com/docs/atlas.en-us.packagingguide.meta/packagingguide/fma_manage_features.htm)