---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af4a7c4176203e826270209ba114a573bef7fb49b65be025a45779784bd60a61
title: disableDismiss and enableDismiss Functions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_presentation_player_function_dismiss.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_player_function_dismiss.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7d120cbb93c997d46879a342f36463fd57944ce29290dea81f1446679d1943c
description: Dismiss functions control how the presentation player is closed and handled when users select the Visit button.
products:
  - Life Sciences
release: "264"
---
# disableDismiss and enableDismiss Functions

Dismiss functions control how the presentation player is closed and handled when users select the Visit button.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

These functions execute long-term operations in the `'returntovisitbuttonpress'` event handler.

## PresentationPlayer.disableDismiss()

To prevent the presentation player from being dismissed immediately after the users select the Visit button, call the `PresentationPlayer.disableDismiss()` function before executing long-term database operations such as queries or upserts.

## PresentationPlayer.enableDismiss()

To notify and dismiss the presentation player, call the `PresentationPlayer.enableDismiss()` function after long-term operations are finished. If `PresentationPlayer.enableDismiss()` isn’t called within 30 seconds, the presentation player is dismissed automatically.

## Usage

The `PresentationPlayer.disableDismiss()` and `PresentationPlayer.enableDismiss()` functions control only the presentation that’s open in the presentation player. The `'returntovisitbuttonpress'` event is also sent only to the presentation that’s currently open when users select the Visit button.

To save data from multiple presentations during one presentation session, users can select the Visit button after presenting a custom presentation. The `'returntovisitbuttonpress'` event is triggered for the current presentation, and any upsert requests are executed. After opening the visit, users can use the Return to Presentation link to return to the same presentation session.

## Example

For example, a user opens a custom presentation in the presentation player. When a page is opened, the `PresentationPlayer.disableDismiss()` function is called during the `'viewappearing'` event to prevent the player from being dismissed while long-running operations are in progress.

After the user finishes the presentation and selects the Visit button, the `'returntovisitbuttonpress'` event is triggered, and the presentation executes its long-running database operations, such as fetching or upserting data. When these operations are complete, the `PresentationPlayer.enableDismiss()` function is called to close the presentation player.