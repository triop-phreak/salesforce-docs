---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bafdd4ed9692f182c42c6dddc5b39ef7404216fdcca80415e90b8b7f80e2bde
title: Geolocation-Based Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_glba.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_glba.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74a6adf520050c15d8a6748dde47342b92e5cfe3b61277949b89a7da623b9466
description: Leverage an automation layer by adding geolocation-based actions to your mobile workers’ daily journey.
products:
  - Field Service
release: "264"
---
# Geolocation-Based Actions

Leverage an automation layer by adding geolocation-based actions to your mobile workers’ daily journey.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

## What’s a geolocation-based action?

Geolocation-Based Action is a Salesforce object that lets you automate actions when mobile workers enter or exit a geofence. For an explanation about the object’s fields, see [Geolocation-Based Action Fields](https://help.salesforce.com/s/articleView?id=service.fs_geolocation_based_action_fields.htm&release=264.0.0&type=5 "Geolocation-Based Actions have the following fields.").

## What types of geolocation-based actions are there?

You can create three types of geolocation-based actions.

- [Platform Alerts](https://help.salesforce.com/s/articleView?id=service.fs_glba.htm&release=264.0.0&type=5): Silently logs a timestamp based on the mobile worker’s location when they arrive or leave a job site. You can run mobile screen flows using platform alerts and specify the quick action flow in the action data.
- [Quick Actions](https://help.salesforce.com/s/articleView?id=service.fs_glba.htm&release=264.0.0&type=5): When the mobile worker arrives or leaves a job site, a quick action pops up.
- [View Records](https://help.salesforce.com/s/articleView?id=service.fs_glba.htm&release=264.0.0&type=5): When the mobile worker arrives or leaves a job site, a record opens.

## How do I set up geolocation-based actions?

You can create a geolocation-based action manually for a specific mobile worker or set up an automation that lets you create actions at scale for all your mobile workers.

For testing purposes, we recommend that you first set up one action so that you can see how it works. Then you can set up flows to automate the actions for you. See [Set Up Geolocation-Based Actions for Field Service Mobile Workers](https://help.salesforce.com/s/articleView?id=service.mfs_lba_parent.htm&release=264.0.0&type=5 "Automate actions based on the location of your mobile workers. Prompt your mobile workers to complete the actions before or after their service appointments and also at other locations like dispatch centers (service territory or service territory members).").

## How can I use geolocation-based actions?

The options are endless, but if you want to get some ideas, take a look at these examples.

![Action Type: Platform Alerts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_example.png)

Action Type: Platform Alerts

**What?**

Automate Site Check-Ins and Check-Outs

**Why?**

Keep track of the times that mobile workers arrived and left job sites. With automated timestamps for geolocation-based actions, you can then create reports that give insights on the time that mobile workers spend at each location. Timestamps are captured even when the mobile app is offline and are more reliable than the manual input given by mobile workers.

**How?**

Create two geolocation-based actions. The first action is silently triggered by a platform alert when the mobile worker arrives at a location. The second action is silently triggered by a platform alert when they leave the location. Then create a report that lists the timestamps of the first check-in and the last check-out. This lets you take into account that it’s possible that the mobile worker has come and gone more than one time. See [Build a Report](https://help.salesforce.com/s/articleView?id=analytics.rd_reports_build.htm&type=5&language=en_US).

![Location-based actions report showing timestamps](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_glba_report.png)

![Action Type: Quick Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_example.png)

Action Type: Quick Actions

**What?**

Get Mobile Workers to Complete a Site Arrival Checklist

**Why?**

Keep the workers and your customers safe by making sure that mobile workers never forget to fill out your site arrival checklist.

**How?**

Create a quick action that opens a checklist. Then create a geolocation-based action that prompts the mobile worker to open the checklist when they arrive at a location.

![Site Arrival Checklist in the app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/mfs_lba.png)

![Action Type: View Records](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_example.png)

Action Type: View Records

**What?**

Show Mobile Workers the Work Plans

**Why?**

Give mobile workers the information they need to get the job done.

**How?**

Create a geolocation-based action that prompts the mobile worker to view a record when they arrive at a location.

![Action Type: Quick Actions or Platform Alert](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_example.png)

Action Type: Quick Actions or Platform Alert

**What?**

Track Mobile Worker's Location for Safety and Get Their Real-time Location.

**Why?**

Keep ‌workers safe and your customers informed with automated location-based notifications on the app when ‌workers arrive at the office or pass by a work facility.

**How?**

When a mobile worker arrives at headquarters, the app automatically clocks them in using service territory. As they move closer to the warehouse, they receive a notification about missing parts. So they can quickly pick up spare parts on the go. Next, when they arrive at the gathering area, the app notifies the shift manager. Finally, when the employee returns from servicing a high-risk area, a message is sent to the service territory manager.

![Geo-location-based action with service territory support](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_glba_serviceterritory.png)

- **[Set Up Geolocation-Based Actions for Field Service Mobile Workers](https://help.salesforce.com/s/articleView?id=service.mfs_lba_parent.htm&release=264.0.0&type=5)**  
    Automate actions based on the location of your mobile workers. Prompt your mobile workers to complete the actions before or after their service appointments and also at other locations like dispatch centers (service territory or service territory members).
- **[Automate Geolocation-Based Actions](https://help.salesforce.com/s/articleView?id=service.mfs_lba_automate.htm&release=264.0.0&type=5)**  
    Set up a flow to automate your actions at scale for all your mobile workers.

#### See Also

- [Geolocation-Based Action Fields](https://help.salesforce.com/s/articleView?id=service.fs_geolocation_based_action_fields.htm&release=264.0.0&type=5 "Geolocation-Based Actions have the following fields.")