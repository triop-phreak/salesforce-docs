---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81a367cbb091aedaaa0497937457d401ede1bc76696d64ecde363cd0521fb533
title: Bulk Actions in Journey Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_bulk_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_bulk_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bfa175ae56bb629eca51d15151dea3ea1668ae6d2ef56263e2077a653ca9da9
description: Manage your journeys more easily from the Journey dashboard. You can modify up to 10 journeys at one time, and choose to do so for the current version or for all versions. Long or complex journeys may take longer to complete the request. You can modify up to 50 journey versions. If your request has more than 50 versions, only the first 50 are requested. The Journey and Version dashboards show which journeys have successfully completed.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Bulk Actions in Journey Builder

Manage your journeys more easily from the Journey dashboard. You can modify up to 10 journeys at one time, and choose to do so for the current version or for all versions. Long or complex journeys may take longer to complete the request. You can modify up to 50 journey versions. If your request has more than 50 versions, only the first 50 are requested. The Journey and Version dashboards show which journeys have successfully completed.

## Stop Multiple Journeys at One Time

- You can’t bulk stop single-send journeys, transactional journeys, or journeys that include Salesforce Data Entry journeys, indicated by the Salesforce icon on the dashboard.
- Journeys must be in a Running or Finishing state.
- When you stop journeys, the status changes to Stopping and updates to Stopped when complete.

## Pause and Resume Multiple Journeys at One Time

Some advanced pausing options aren’t available in this Dashboard view. You can still access the journeys individually from the journey canvas.

- You can pause and resume Salesforce Data Entry journeys.
- Journeys must be in a Running state to pause and in a Paused state to resume.
- When you pause journeys, the status changes to Pausing and updates to Paused when complete.
- When you resume journeys, the status changes to Resuming and updates to Running when complete.

#### See Also

- [Stop a Journey](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_stop_journey.htm&type=5&language=en_US)
- [Journey Pause](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_pause.htm&type=5&language=en_US)