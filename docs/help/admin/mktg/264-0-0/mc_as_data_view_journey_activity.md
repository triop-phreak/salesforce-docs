---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a22dde19fcb492d41b841cbeb513e31d66dc462f830bf2ff38a44d14e5a5493f
title: "Data View: Journey Activity"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_data_view_journey_activity.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_data_view_journey_activity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 733dec855e853d27218f2d1cacf4af766d543a150e4c5c40616aa6e3b08c410d
description: To view data about activities used in your journeys, use the _JourneyActivity data view in Automation Studio.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Data View: Journey Activity

To view data about activities used in your journeys, use the \_JourneyActivity data view in Automation Studio.

Dates and times are stored in Central Standard Time. Daylight Savings Time isn’t observed. To view time-related data in your time zone, set time zone user preferences.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note JourneyActivityObjectID corresponds to TriggererSendDefinitionObjectID in the \_Sent, \_Open, \_Click, and \_Bounce, data views.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note When profile attributes are created in Enterprise 2.0 accounts, new columns are added to the \_EnterpriseAttribute table. Data view queries in Enterprise 2.0 accounts can return results from profile attribute columns in addition to the columns listed here.

    
| Name | Description | DataType | Data Extension Data Type | Nullable |
| --- | --- | --- | --- | --- |
| VersionID | The unique identifier for the version of the journey | uniqueidentifier(36) | Text |   |
| ActivityID | The unique identifier for the activity. There are one or more ActivityID’s associated to a VersionID. | uniqueidentifier(36) | Text |   |
| ActivityName | The name of the activity | nvarchar(200) | Text | X |
| ActivityExternalKey | The external key associated with the activity | nvarchar(200) | Text |   |
| JourneyActivityObjectID | Use this unique identifier to join to email tracking system data views to identify a journey email’s Triggered Send Definition. | uniqueidentifier(36) | Text | X |
| ActivityType | The type of activity | nvarchar(512) | Text | X |

#### See Also

- [Activity IDs in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_activity_id.htm&release=264.0.0&type=5 "Find any activity’s unique identifier in a draft, running, paused, or stopped journey after the journey is saved. This feature helps customers and Support agents locate the issue when troubleshooting an activity.")