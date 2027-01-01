---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7fd77aba198c68eec85e0fbdeb785e8fbba2adde8bebc770ed334b4f25aae9bf
title: Journey Versions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_journey_versions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_journey_versions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 174795cadb2eb993733328db8d0883b792ee3dc434d9c1474d6b0d24c03ea629
description: Manage multiple versions of customer journeys in Journey Builder. Configure a new journey version to change journey activities without affecting contacts in the current journey version.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Journey Versions

Manage multiple versions of customer journeys in Journey Builder. Configure a new journey version to change journey activities without affecting contacts in the current journey version.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note This feature isn’t supported in Single Send journeys.

Only one draft version of a journey can exist at a time. You aren’t required to activate new draft versions immediately. Unfinished drafts are saved in the versions pane. To edit a draft, click an unfinished draft in the versions pane. After a version is activated, it becomes the current version. New contacts aren’t admitted into previous versions. Upon activation, this version begins detecting the journey's entry event and admitting contacts who qualify. A journey's Contact Entry and Journey settings persist across all versions.

The previous version of the journey continues to process contacts until all contacts present when the new version was activated have exited. Then the previous version becomes inactive. You can create drafts from inactive versions, but you can't relaunch an inactive version. Event keys carry across multiple versions of journeys.

You can’t reactivate a stopped version. To activate a new version based on a stopped version, navigate to the stopped version, click **New Draft**, then click **Activate**. Contacts that previously exited the journey aren’t admitted into the new version.

- **[Create a Journey Version](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_create_journey_version.htm&release=264.0.0&type=5)**  
    To add, remove, reconfigure, or change the order of activities on the Journey Builder canvas, create a draft version of a Marketing Cloud Engagement journey. To prompt contacts to enter the new version, activate the draft.
- **[Stop a Journey](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_stop_journey.htm&release=264.0.0&type=5)**  
    Stop a customer journey in Journey Builder.
- **[Bulk Actions in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_bulk_actions.htm&release=264.0.0&type=5)**  
    Manage your journeys more easily from the Journey dashboard. You can modify up to 10 journeys at one time, and choose to do so for the current version or for all versions. Long or complex journeys may take longer to complete the request. You can modify up to 50 journey versions. If your request has more than 50 versions, only the first 50 are requested. The Journey and Version dashboards show which journeys have successfully completed.
- **[Delete Drafts and Inactive Journeys](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_delete_drafts_inactive_journeys.htm&release=264.0.0&type=5)**  
    You can delete draft and inactive Marketing Cloud Engagement journeys in Journey Builder. When you delete an inactive version, all of that journey's goal and performance data are permanently removed. The journey's cumulative totals still include the goal and performance data tied to it.

#### See Also

- [Mobile Activity Tracking](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_sms_push_activity_tracking.htm&release=264.0.0&type=5 "Find tracking information for each mobile message activity on your running journey’s canvas. Click a mobile message activity to access statistics. Select a timeframe for your analytics from the date field. Access more Journey Builder mobile message tracking in Mobile Studio.")
- [Update an Email Activity in a Journey](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_update_an_email_in_a_running_journey.htm&release=264.0.0&type=5 "Edit an email in a running journey.")