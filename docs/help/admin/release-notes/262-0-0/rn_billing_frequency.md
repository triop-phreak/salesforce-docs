---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2bc71ccf3a63eec9bc730f68dcc8b327398d9b3e7b7ac89f5b2ae80d03fa494
title: Change from Higher to Lower Billing Frequencies on New Sale Orders and Quotes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_billing_frequency.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_billing_frequency.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1971bc03cfbbca9ec655a196321fa100e9a7321dace3097035fed01458c43e03
description: Your sales representatives can update the billing frequency on new sale orders and quotes, from longer pricing terms such as semi-annual or annual, to shorter billing cycles such as monthly or quarterly, and vice versa. When the order is activated, Billing automatically generates accurate billing schedules with appropriate billing period amounts based on the updated billing frequency.
products:
  - Cross Cloud
release: "262"
---
# Change from Higher to Lower Billing Frequencies on New Sale Orders and Quotes

Your sales representatives can update the billing frequency on new sale orders and quotes, from longer pricing terms such as semi-annual or annual, to shorter billing cycles such as monthly or quarterly, and vice versa. When the order is activated, Billing automatically generates accurate billing schedules with appropriate billing period amounts based on the updated billing frequency.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Advanced or Revenue Cloud Billing license.

**Who:** To change billing frequencies, you need the Billing Admin or the Billing Operations User permission set.

**How:** Make sure that the Change Billing Frequency checkbox is enabled on the billing treatment associated with the order product. Then, in the Billing Information section of the Order Product record, change the billing frequency to any billing cycle, such as Monthly, Quarterly, Semi-Annual, or Annual.