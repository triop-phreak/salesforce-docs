---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 267e17031d5b8763da5bd9225d954abb94b146f5bc392c12485e81718baefbc5
title: Get Information About a Release Update
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/release_updates_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.release_updates_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49b97933b548e4fcc160aee3404df869dea6ae4ec13d852b321c7cbe231468f7
description: Each release update gets a card on the Release Updates page in Setup. Understand how the updates appear in Setup and how to view key information, such as when Salesforce enforces each update, at a glance.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Get Information About a Release Update

Each release update gets a card on the Release Updates page in Setup. Understand how the updates appear in Setup and how to view key information, such as when Salesforce enforces each update, at a glance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_tip.png)

Tip Setup with Agentforce can help you review release updates more efficiently. For more information, see [Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_overview.htm&language=en_US) and [Org Health and Usage in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_org_health_usage.htm&language=en_US).

## View Release Updates by Status

The Release Updates page in Setup includes a card (2) for each release update.

![The Release Updates page with the tabs and a release card circled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/release_update_setup_page.png)

Use tabs (1) to view release updates by their status. In each view, release update cards are sorted by Complete Steps By date, from earliest to latest. Cards without a Complete Steps By date appear at the end, sorted alphabetically by release update name.

- Needs Action: Incomplete, unenforced updates. The Release Updates page opens to this view by default.
- Due Soon: Incomplete, unenforced updates with an approaching Complete Steps By date.
- Overdue: Incomplete, unenforced updates with a past Complete Steps By date.
- Archived: Updates marked as completed or enforced by Salesforce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Release updates in the Due Soon and Overdue views also appear in the Needs Action category.

Here are two important terms for release updates:

Completed

A Salesforce admin for the org marked all steps for this release update as complete and confirmed that testing is complete for this update. Marking a release update completed tracks your progress. It doesn't enforce the update or apply its changes.

Enforced

Salesforce applied the changes in the release update to your org. You can't reverse the changes after Salesforce enforces the update.

When you complete a release update, the card moves to the Archived tab, even if Salesforce hasn't enforced the update. So, a completed release update can have a future enforcement date.

## Read a Release Update Card

A release update card shows enforcement timing, your completion progress, and whether the update supports a test run. For updates with scheduled enforcement, the card also shows the Complete Steps By date.

![A card for an incomplete release update with Enforcement Scheduled in Spring '27 and a Complete Steps By date of January 1, 2027.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/release_update_card_numbered.png)

Find the release or date when Salesforce enforces this update at the bottom left of the card, preceded by Enforcement Scheduled (2). If enforcement is scheduled for a major release, get your instance's upgrade date from [Trust Status](https://status.salesforce.com/). See [Get Your Org Status and Upcoming Maintenance Dates with My Domain](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_get_system_info.htm&release=264.0.0&type=5 "Get information about system performance and availability from trust.salesforce.com. This trust page reports status information based on your Salesforce instance. If you don’t know your instance, use your My Domain name to look it up.").

The card also includes other key information, such as the category, whether the update supports a test run, and whether Salesforce updated the release update steps.

If the release update supports a test run, you can enable or disable the test run until the Complete Steps By date (1). If Salesforce enforces the update on a specific date, the Complete Steps By date is that date. Otherwise, the Complete Steps By date is a month before Salesforce starts deploying the enforcement release.

After you complete a release update or Salesforce enforces a release update, the card on the Archived tab indicates your progress (4). If all release update steps are complete, the release update card includes the word Completed with a checkmark (3) in the upper right corner. If Salesforce enforced the release, the bottom-left corner includes the enforcement release or date (5).

![A card for a completed release update with numbered callouts for the green checkmark, a progress bar, and the "Enforced in" value.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/release_update_card_completed.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_tip.png)

Tip You can still mark steps complete for an enforced release update on the Archived tab.

## Release Updates with No Enforcement

Incomplete release updates with no enforcement appear at the bottom of the Needs Action view on the Release Updates page. The release update card doesn't include the Complete Steps By and Enforcement Scheduled sections.

![A card for a canceled update without the Complete Steps By and Enforcement Scheduled sections.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/release_update_card_canceled.png)

If a release update has no enforcement information, read the update summary for instructions on how to proceed. Release updates with no enforcement fall into three categories.

- Salesforce canceled the enforcement of the update. For example: "This update was scheduled to be enforced in Winter '25. Starting Winter '25, Salesforce no longer enforces this update, but we recommend that you enable it."
- The update is highly recommended but not enforced. For example: "Upgrade existing LWR sites to enhanced LWR sites to take advantage of the latest features, including partial deployment, enhanced CMS workspaces and channels, expression-based visibility, and more."
- Salesforce canceled the release update. For example: "This release update has been postponed indefinitely while we change the implementation to reduce customer impact. The release update won’t be enforced in its present form. Don’t enable it."

A canceled release update can remain in the Needs Action view. If the update summary says not to enable the update, don't enable it. To move a canceled update or an update that you don't plan to implement to Archived, mark the steps complete and confirm completion. In this case, confirmation records your decision not to implement the update. Confirmation doesn't indicate that you enabled or tested the changes. See [Manage Release Updates](https://help.salesforce.com/s/articleView?id=xcloud.release_updates_manage.htm&release=264.0.0&type=5 "Review the requirements for each release update, and then test the changes. For updates with scheduled enforcement, complete the required steps before Salesforce enforces the changes. Track your progress for each release update directly in Setup.").

## Get Details About a Release Update

To get summary information about an update without leaving the Release Updates page, click **View Details**. Use the expandable sections to see details about the changes, improvements you can expect, and impact on your org.

![Release update details window with three expandable sections.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/release_update_view_details.png)

To act on an update, click **Get Started**. For in-progress updates, click **Resume**, and for completed or enforced release updates, click **View Update**. See [Manage Release Updates](https://help.salesforce.com/s/articleView?id=xcloud.release_updates_manage.htm&release=264.0.0&type=5 "Review the requirements for each release update, and then test the changes. For updates with scheduled enforcement, complete the required steps before Salesforce enforces the changes. Track your progress for each release update directly in Setup.").

#### See Also

- [Release Updates](https://help.salesforce.com/s/articleView?id=xcloud.release_updates.htm&release=264.0.0&type=5 "Salesforce periodically releases updates that improve the performance, security, logic, and usability of your org, but that can affect your existing customizations. Each update gets a card on the Release Updates page in Setup.")
- [Manage Release Updates](https://help.salesforce.com/s/articleView?id=xcloud.release_updates_manage.htm&release=264.0.0&type=5 "Review the requirements for each release update, and then test the changes. For updates with scheduled enforcement, complete the required steps before Salesforce enforces the changes. Track your progress for each release update directly in Setup.")