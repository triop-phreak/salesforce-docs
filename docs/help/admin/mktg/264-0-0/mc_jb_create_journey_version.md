---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8a8a8b4470a0aef96b8f708f98c0c9f441328398a624d0260d40a6798e4fd8d
title: Create a Journey Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_create_journey_version.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_create_journey_version.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ee798f60901c53e8bbc764630fc99ed5b60752246ae9c9e46ec1a0688b9dfd9
description: To add, remove, reconfigure, or change the order of activities on the Journey Builder canvas, create a draft version of a Marketing Cloud Engagement journey. To prompt contacts to enter the new version, activate the draft.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Journey Version

To add, remove, reconfigure, or change the order of activities on the Journey Builder canvas, create a draft version of a Marketing Cloud Engagement journey. To prompt contacts to enter the new version, activate the draft.

A journey’s Contact Entry settings persist across all versions. If the previous version is set to readmit a contact only after they exit the journey, contacts in the journey are switched to the new journey. After they exit the previous version, they’re eligible for the new version. If you configure a previous journey version to not readmit contacts, contacts aren’t admitted to the new version.

1. Open the journey and click **New Version**.
    
    An editable view of the current journey appears on the canvas.
2. Make your changes to the journey activities.
3. Save your changes.
4. Click **Activate**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_important.png)
    
    Important When a draft is activated, that draft becomes the current version. The version that was current becomes a previous version.