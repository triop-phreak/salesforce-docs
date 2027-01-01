---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65009c4359551077f0d2a6ec1b06966ea8c45dadcd7be73a596658c9a42fba1d
title: Cadence Builder 2.0 Cadences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/se_cadences_builder_2.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.se_cadences_builder_2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5aa95f5cc9ca144cce9145c73c41a070164d20237634437b2a7216c239877cb6
description: Cadence Builder 2.0 cadences are responsive to target engagement, using three separate tracks—main, positive, and negative—to hold cadence steps appropriate to different target engagements. Entry rules for each track let targets move to the appropriate track based on their engagements, whenever they occur.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Cadence Builder 2.0 Cadences

Cadence Builder 2.0 cadences are responsive to target engagement, using three separate tracks—main, positive, and negative—to hold cadence steps appropriate to different target engagements. Entry rules for each track let targets move to the appropriate track based on their engagements, whenever they occur.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note To watch a video demonstration of building a cadence with Cadence Builder 2.0, see [Cadence Builder 2.0](https://salesforce.vidyard.com/watch/9GredDSiDxwNpWSMzzRYW6).

Cadence creators can build cadences with separate tracks, or series of steps, for targets of different levels of interest or engagement.

- A main track, usually with steps for targets who haven't yet engaged
- A positive track for targets who have engaged or shown interest
- A negative track for targets that have expressed a lack of interest

The builder canvas lets you see the steps in each track, drag steps to and from a track, and configure step details, all in one view.

Cadence creators can use each track in the way that makes sense for their team and can set rules to control when a target moves from one track to another. Targets can move from track to track at any time based on the track entry rules. For example, the positive track can have an entry rule that moves a target to that track when they click a link in an email sent in a previous step in either of the other two tracks.

![The Cadence Builder 2.0 authoring environment.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/high_velocity_sales/se_cadence_builder_2.jpg)

When track entry rules cause a target to move from one track to another, the cadence cancels the target's current step and moves the target to the first step of the new track. The start time of the first step is the later of the start time of the canceled step and the first step of the new track. This timing prevents the track change from causing two steps to occur closer together than the cadence designer intended. For example, if a target's current step on the main track starts in one day but an entry rule sends the target to a step that's set to start immediately, that new step starts in one day instead.

Cadence authors create steps and cadence exit rules in the same way in Cadence Builder 2.0 and Cadence Builder Classic.

## Considerations

Keep in mind these considerations when using Cadence Builder 2.0.

- Cadence exit rules on the main track apply to all tracks. When an exit rule condition is met, the target leaves the cadence no matter which track they're on.
- Cadence exit rules and track entry rules don't work when the target is on the last step of the main track if the step is an email step.
- Targets can move between tracks based on the track entry rules, but can't move back to a previously visited track.
- You can only use each specific engagement event in one entry or exit rule.
- We recommend planning your cadence steps from start to finish before beginning to build a cadence.
- You can connect multiple cadences with cadence links. Linked cadences can be used to implement more complex cadence engagement response scenarios.
- Scheduled cadence steps appear as tasks in the Activity Timeline on prospect records. These are proxy tasks generated by Salesforce. When the cadence step is completed, the proxy task is deleted and replaced by a completed activity record.