---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdb81ebbc337e80d1129b4a6031b7e010baf2eb4b2579eea5b56f68d375b6b77
title: Enable Source Tracking in Sandboxes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_sandbox_enable_source_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_sandbox_enable_source_tracking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f588fda395b91b06238299d5b198ee2b95068bdc85be0252d4ed46a7d3ba0652
description: By enabling source tracking in Developer and Developer Pro sandboxes, Salesforce DX tooling can automatically track new, changed, and deleted metadata components. You can then select and determine which changes to move forward in the development cycle and release. For DX tooling that uses a Salesforce DX project or source control repository, source tracking can aid in conflict detection and resolution. And best of all, because source tracking identifies which metadata components changed, you no longer have to manually keep track of changes.
products:
  - Salesforce Platform
release: "264"
---
# Enable Source Tracking in Sandboxes

By enabling source tracking in Developer and Developer Pro sandboxes, Salesforce DX tooling can automatically track new, changed, and deleted metadata components. You can then select and determine which changes to move forward in the development cycle and release. For DX tooling that uses a Salesforce DX project or source control repository, source tracking can aid in conflict detection and resolution. And best of all, because source tracking identifies which metadata components changed, you no longer have to manually keep track of changes.

You can enable source tracking in Developer and Developer Pro sandboxes in two ways: in your production org for all sandboxes created from it, or for a specific sandbox. After you turn on source tracking, you can disable it at any time.

- For all Developer and Developer Pro sandboxes—when you enable the feature in your production org, all newly created and refreshed sandboxes use source tracking. Existing sandboxes don’t have source tracking enabled until you refresh them.
- For a specific Developer or Developer Pro sandbox—if you don’t want to enable source tracking in all sandboxes, or want to enable source tracking without refreshing the sandbox, you can enable it directly in the sandbox from the Sandbox Settings Setup page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note Source tracking isn’t supported and can’t be enabled for Partial Copy sandboxes, Full sandboxes, or Developer Edition orgs. Source tracking can result in metadata deployments taking longer to complete.

## Enable Source Tracking for All Developer and Developer Pro Sandboxes

Enable source tracking for all Developer and Developer Pro sandboxes in your production org from the Dev Hub Setup page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. For <strong>Professional</strong> and <strong>Database.com</strong> Editions, you can only enable source tracking directly in the sandbox.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3529e111">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3529e111 ">To view a sandbox:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3529e111 ">View Setup and Configuration AND Customize Applications</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3529e111 ">To create, refresh, activate, and delete a sandbox:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3529e111 ">Manage Dev Sandboxes (Developer or Developer Pro only) or Manage Sandboxes (all
                sandbox types)</td>

            </tr>
          </tbody>
        </table>

1. Log in to the source (production) org.
2. From Setup, find and select **Dev Hub**.
    
    If you don't see Dev Hub in the Setup menu, make sure that the source org is one of the supported editions.
3. Select **Enable Source Tracking in Developer and Developer Pro Sandboxes**.
4. Refresh any existing Developer or Developer Pro sandboxes to enable this feature.
    
    Source tracking is automatically enabled for any newly created or refreshed Developer or Developer Pro sandboxes.

You can disable this feature at any time by clicking the toggle. When the sandbox is refreshed, all source tracking information is deleted.

## Enable Source Tracking in a Specific Sandbox

Enable source tracking for a specific Developer or Developer Pro sandbox in its Settings Setup page. This feature remains enabled in a cloned sandbox. If you refresh a sandbox, you must re-enable this feature.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Developer and Developer Pro sandboxes</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3529e233">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3529e233 ">To view a sandbox:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3529e233 ">View Setup and Configuration AND Customize Applications</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3529e233 ">To create, refresh, activate, and delete a sandbox:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3529e233 ">Manage Dev Sandboxes (Developer or Developer Pro only) or Manage Sandboxes (all
                sandbox types)</td>

            </tr>
          </tbody>
        </table>

1. Log in to the Developer or Developer Pro sandbox.
2. From Setup, find and select **Sandbox Settings**.
3. Click **Enable Source Tracking in This Sandbox**.

Metadata changes from this point forward are tracked, but existing metadata changes made before you enabled this feature aren’t tracked. When the sandbox is refreshed, all source tracking information is deleted. If you haven’t enabled source tracking in the production org for all Developer and Developer Pro sandboxes, and you want the refreshed sandbox to use source tracking, you must re-enable the feature in the Sandbox Settings page.

If you disable source tracking, it can take several days to clean up the source tracking records. The process isn’t instantaneous. You can re-enable source tracking after the cleanup process is finished.