---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76143d36df651bfc594e64c16ccf7924dcf5c67badb1e4eb1f7f6fd7ded60f6c
title: Troubleshoot Release Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/release_updates_troubleshoot.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.release_updates_troubleshoot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ddbf921a2ac743629a45ae92075ff36b8064ee1d2e4cd057c46717545dd07469
description: Find a missing release update, and fix inactive or missing buttons and sections on a release update. Completing a release update tracks your progress and doesn't apply its changes. A canceled release update can remain in the Needs Action view until you confirm that you don't plan to implement it.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Troubleshoot Release Updates

Find a missing release update, and fix inactive or missing buttons and sections on a release update. Completing a release update tracks your progress and doesn't apply its changes. A canceled release update can remain in the Needs Action view until you confirm that you don't plan to implement it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

## A Release Update Is Missing from Setup

If the Release Updates page is available but a specific release update isn't on that page, check these common reasons.

- Your org hasn't received the release or patch that introduces the release update. For example, an update introduced in Summer '27 doesn't appear in a production org that's still on Spring '27. Release updates often appear in a sandbox before production because of the Salesforce deployment schedule.
- When Salesforce enables the new behavior in new orgs, the release update appears only in orgs created before Salesforce introduced the update.
- Your org doesn't meet a requirement for the release update. Some release updates are available only in orgs that have a specific feature or setting. If the release update appears in production but not in a sandbox, check whether the sandbox meets the requirements.
- The release update is completed or enforced. Check the Archived tab. For the definitions of completed and enforced, see [Get Information About a Release Update](https://help.salesforce.com/s/articleView?id=xcloud.release_updates_view.htm&release=264.0.0&type=5 "Each release update gets a card on the Release Updates page in Setup. Understand how the updates appear in Setup and how to view key information, such as when Salesforce enforces each update, at a glance.").
- Salesforce canceled the release update. Check the Archived tab and the bottom of the Needs Action tab. See "Release Updates with No Enforcement" in [Get Information About a Release Update](https://help.salesforce.com/s/articleView?id=xcloud.release_updates_view.htm&release=264.0.0&type=5 "Each release update gets a card on the Release Updates page in Setup. Understand how the updates appear in Setup and how to view key information, such as when Salesforce enforces each update, at a glance.").
- Salesforce postponed the release update. A postponed release update has no Complete Steps By date until Salesforce reschedules it, so it appears at the end of each view. See [Get Information About a Release Update](https://help.salesforce.com/s/articleView?id=xcloud.release_updates_view.htm&release=264.0.0&type=5 "Each release update gets a card on the Release Updates page in Setup. Understand how the updates appear in Setup and how to view key information, such as when Salesforce enforces each update, at a glance.").

Each release update has a release note that states when Salesforce introduced the update, which orgs see it, and where the new behavior is enabled by default. For links to the release notes for active and recently postponed or canceled release updates, see [Release Updates](https://help.salesforce.com/s/articleView?id=release-notes.rn_ru.htm&language=en_US) in the Salesforce release notes.

For more about the cards and tabs on the Release Updates page, see [Get Information About a Release Update](https://help.salesforce.com/s/articleView?id=xcloud.release_updates_view.htm&release=264.0.0&type=5 "Each release update gets a card on the Release Updates page in Setup. Understand how the updates appear in Setup and how to view key information, such as when Salesforce enforces each update, at a glance.").

## A Button or Section on a Release Update Is Missing or Inactive

If the Enable Test Run or Disable Test Run button is missing or inactive, check these causes.

- If the Enable Test Run button on a release update is missing, complete the release update steps to implement the changes. Not all release updates support a test run.
- If the Enable Test Run button on a release update is inactive, first check the Complete Steps By date. Enable Test Run and Disable Test Run are unavailable after that date. If the Complete Steps By date is in the future, complete the release update steps. For some release updates, the button becomes active only after you complete some or all steps.
- If the Disable Test Run button on a release update is missing, Disable Test Run is unavailable. The testing period has ended, the update doesn't support test runs, or the update doesn't include a way to disable a test run.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Sandbox test periods can end before the Complete Steps By date.

If you can't complete a release update step, check for these causes.

- If the Mark as Complete button is inactive on a step, mark the previous steps in the release update complete. Some release updates require you to complete the steps in order.
- If the Mark as Incomplete button is inactive on a step, or if clicking Mark Incomplete has no effect, then you can't revert the step status. This behavior can occur for these reasons:
    - The Enable Test Run option requires that step.
    - The release update is complete. After you click Done and confirm that you completed the release update, all steps remain complete.
    - Salesforce enforced the release update. After enforcement, you can't mark the update's steps as incomplete.
- If the Done button is inactive on the last step, complete all other steps in the release update. The Done button is available only after you complete all other steps.

If you can't find the option to request a self-service extension for a release update, check for these causes. Only some release updates support self-service extensions, and those extensions have limits. See [Request an Extension for a Release Update](https://help.salesforce.com/s/articleView?id=xcloud.release_updates_extension.htm&release=264.0.0&type=5 "For some release updates, Salesforce offers a self-service option to postpone the enforcement. To determine whether a self-service extension is available, check the release update details. If an extension is available, you can request an extension from the details page of the release update.").

## Completed, Enforced, and Canceled Release Updates

Completed and enforced are different states. For the definitions, see [Get Information About a Release Update](https://help.salesforce.com/s/articleView?id=xcloud.release_updates_view.htm&release=264.0.0&type=5 "Each release update gets a card on the Release Updates page in Setup. Understand how the updates appear in Setup and how to view key information, such as when Salesforce enforces each update, at a glance.").

If a release update is complete but the changes aren't in effect, an admin probably marked at least one step complete without following the instructions. Marking a step complete doesn't apply any changes to your org. On the Archived tab, click **View Update** on the release update card, and follow the instructions in each step.

If a canceled release update appears in the Needs Action view of the Release Updates page, it didn't move to the Archived tab. See "Release Updates with No Enforcement" in [Get Information About a Release Update](https://help.salesforce.com/s/articleView?id=xcloud.release_updates_view.htm&release=264.0.0&type=5 "Each release update gets a card on the Release Updates page in Setup. Understand how the updates appear in Setup and how to view key information, such as when Salesforce enforces each update, at a glance.").

#### See Also

- [Release Updates](https://help.salesforce.com/s/articleView?id=xcloud.release_updates.htm&release=264.0.0&type=5 "Salesforce periodically releases updates that improve the performance, security, logic, and usability of your org, but that can affect your existing customizations. Each update gets a card on the Release Updates page in Setup.")
- [Get Information About a Release Update](https://help.salesforce.com/s/articleView?id=xcloud.release_updates_view.htm&release=264.0.0&type=5 "Each release update gets a card on the Release Updates page in Setup. Understand how the updates appear in Setup and how to view key information, such as when Salesforce enforces each update, at a glance.")
- [Manage Release Updates](https://help.salesforce.com/s/articleView?id=xcloud.release_updates_manage.htm&release=264.0.0&type=5 "Review the requirements for each release update, and then test the changes. For updates with scheduled enforcement, complete the required steps before Salesforce enforces the changes. Track your progress for each release update directly in Setup.")