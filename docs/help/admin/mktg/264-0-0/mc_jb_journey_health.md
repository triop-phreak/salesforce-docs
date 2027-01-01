---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f6eaa3f064901857329fc53e271edddd24f16ef36a6f2b13c85899ff2619577
title: Journey Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_journey_health.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_journey_health.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e220ad439c1cd8147816a17f220ac1de190060606d252856808fe7d6e8b58497
description: The Health panel in Journey Builder shows goal and journey population data for a running or stopped multi-step journey. The statistics in the Health panel are shown for the version of the journey you are in currently.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Journey Health

The Health panel in Journey Builder shows goal and journey population data for a running or stopped multi-step journey. The statistics in the Health panel are shown for the version of the journey you are in currently.

## Contact Path

Use the contact key to search for a contact and view their path through the journey during the last 30 days. From here you can remove a contact from the journey or gain insight into why a contact exited a journey prematurely.

## Goal

The Goal section states the goal in plain language. It also shows the percentage or number of contacts in the journey that reached the goal under Goal Attainment.

Journey Builder measures goal attainment by comparing the number of contacts who reached the journey goal to the goal target set during goal configuration.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note If you didn’t set a goal target, goal attainment is shown as null (--).

## Journey Counts

Under Current Population, view the number of contacts that are currently in the journey. This number represents contacts in a wait activity at the current time.

## Alerts

This section shows the total number of contacts in a wait activity at least 60 minutes past its scheduled expiration. This total is the number of contacts who haven’t resumed their progress through the journey workflow.

When a wait activity is configured, you choose its duration. To determine when a contact leaves a wait activity, the system adds the duration you set to the date and time the contact enters the wait activity. After a contact reaches their scheduled end date, they continue through the workflow of the journey.

Under some conditions, delays occur when Journey Builder processes a contact continuing from a wait activity into the rest of the journey. The Contacts Past Due in Wait alert displays the number of contacts remaining in a wait activity 60 minutes without continuing in the journey. This wait alert indicates that processing capability has slowed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note Due to system limitations, the Alerts section refreshes every 60 minutes. This threshold isn’t editable.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_tip.png)

Tip To see entry results and goal data for all versions of a journey, click the version label in the canvas header.

#### See Also

- [View a Contact Path in a Journey](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_view_path_remove_contact.htm&release=264.0.0&type=5 "Use this feature to locate a contact in a running or stopped journey and view the path they took within the last 30 days. From here, you can determine where a contact is in a journey and if they exited a journey early or finished a journey. You can also remove the contact from any point in the journey.")