---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e83b45e721bcb7ca06ab296629c352c92b2d22043ac671c5821467648de464ce
title: Refresh Mobile Filtered List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_refresh_mobile_filtered_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_refresh_mobile_filtered_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35744af586832c9ab524802c81a2f70a12c496c7df4c9fa71c30697ab7d1af44
description: Create an automation in Automation Studio to refresh the mobile filtered list in MobileConnect.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Refresh Mobile Filtered List

Create an automation in Automation Studio to refresh the mobile filtered list in MobileConnect.

1. Create the contacts list in MobileConnect.
2. Create an automation in Automation Studio.
3. Add Refresh Mobile Filtered List Activity to the first step.
4. Add Wait Activity to the second step. We recommend at least 5–15 minutes.
5. Add Send SMS Activity to the third step.
6. Add the contacts list you created in MobileConnect.
7. To receive a notification when the automation is completed, enter an email address.
8. Schedule and activate the automation.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)
    
    Note  Ensure that the Mobile Filtered List is set to **Auto-refresh before send** the list or the SMS message, but not both. Multiple processes trying to run on the same asset at the same time could create issues.

#### See Also

- [Automate Processes in Automation Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_as_defining_an_automation.htm&language=en_US)
- [Automation Studio Activities](https://help.salesforce.com/s/articleView?id=mktg.mc_as_using_automation_studio_activities.htm&language=en_US)