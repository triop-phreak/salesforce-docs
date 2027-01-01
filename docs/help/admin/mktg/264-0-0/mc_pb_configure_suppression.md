---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce24160a674cb235ce0dfe4e545ab1863d43d27db538d82a2c376f5f7eb8bb21
title: Configure the Data Suppression Period for Einstein Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_configure_suppression.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_configure_suppression.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 098a81ab527d80e6cb08f25a50c2cf1d2cbd22b204f6dbfde2a7a7b5b78ae6f3
description: The default suppression period before deleting a customer profile is 14 days. During the suppression period, the system holds existing data but doesn’t collect more. At the end of the suppression period, all profile data is deleted. You can change the default suppression period.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Configure the Data Suppression Period for Einstein Recommendations

The default suppression period before deleting a customer profile is 14 days. During the suppression period, the system holds existing data but doesn’t collect more. At the end of the suppression period, all profile data is deleted. You can change the default suppression period.

1. In Einstein Recommendations, select either **Email Recommendations** or **Web Recommendations**.
2. On the Report tab, click **Admin Tools**.
3. Click **Privacy Settings**.
4. Enter the number of days for the suppression period, up to 30 days.
5. Save the configuration.