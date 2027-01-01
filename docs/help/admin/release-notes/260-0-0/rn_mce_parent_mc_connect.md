---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed47abf7d6701c6f05648ac8e96ea34fb92530e8fc967b28130d95cdcffecfa4
title: Improve Precision in Salesforce Data Entry Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_mce_parent_mc_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mce_parent_mc_connect.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afc0b51b160629146e3430b8cc420323bf699fcb0a183b6b584cac13a3153057
description: We increased the precision of Salesforce Data Entry events in Journey Builder. The Is Updated operator on Entry Criteria now compares a field's before and after values to more accurately detect any changes to CRM objects, so that more contacts can enter journeys at the right time. For example, a contact whose Onboarding Status field changes from In Progress to Completed now correctly qualifies for journey entry, allowing automation based on specific customer lifecycle changes.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Improve Precision in Salesforce Data Entry Events

We increased the precision of Salesforce Data Entry events in Journey Builder. The Is Updated operator on Entry Criteria now compares a field's before and after values to more accurately detect any changes to CRM objects, so that more contacts can enter journeys at the right time. For example, a contact whose Onboarding Status field changes from In Progress to Completed now correctly qualifies for journey entry, allowing automation based on specific customer lifecycle changes.

**Where:** This change applies to all Marketing Cloud Engagement editions using Marketing Cloud Connect and Journey Builder.

SEE ALSO | _Knowledge Article_: [Understanding Changes to Journey Builder Salesforce Data Entry Events](https://help.salesforce.com/s/articleView?id=005227559&type=1&language=en_US)