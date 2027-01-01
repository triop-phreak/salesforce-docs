---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7e80e333fca293d817b34f08196f017f165e163c7aee058d272616fd934eec5
title: Build a Flow to Notify Tribute Recipients
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_build_flow_notify_tribute.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_build_flow_notify_tribute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 334f24166ef618c082b271a45e9ac51e139f650fe5a1344d0aaeb8e0ab3d8211
description: Create a quick way for users to email people about honor or memorial donations.
products:
  - Nonprofit
release: "264"
---
# Build a Flow to Notify Tribute Recipients

Create a quick way for users to email people about honor or memorial donations.

1. Refer to the step-by-step instructions in [Build a Donor Email Flow for Nonprofit Success Pack (NPSP) on Trailhead](https://trailhead.salesforce.com/en/content/learn/projects/build-a-donor-email-flow-for-nonprofit-success-pack-npsp).
2. Key information you need to adapt the acknowledgment flow for emailing tribute recipients:
    
     
    | Variable Needed | Opportunity Field |
    | --- | --- |
    | Indication to notify via email | Notification Preference |
    | Recipient's name | Notification Recipient Name |
    | Recipient email address | Notification Recipient Email |
    | Message to include in notification | Notification Message |
    | Name of the person being honored or memorialized | Honoree Name |
    | Indicate if notification was sent | Tribute Notification Status |
    | Set the date the notification was sent | Tribute Notification Date |

Want to learn more about Salesforce Flows? Head over to Trailhead and explore [Build Flows with Flow Builder](https://trailhead.salesforce.com/en/content/learn/trails/build-flows-with-flow-builder).