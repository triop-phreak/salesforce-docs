---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb0bdfb45aefed0b8944977fc98119b6759ad3cdbeff1b8e1ef0714decfc6169
title: Manage Release Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/release_updates_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.release_updates_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4e72cb8e6c2842eb50d47c1ec99291a903c3894b8d509558c3733d5a51f51ee
description: Review the requirements for each release update, and then test the changes. For updates with scheduled enforcement, complete the required steps before Salesforce enforces the changes. Track your progress for each release update directly in Setup.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Manage Release Updates

Review the requirements for each release update, and then test the changes. For updates with scheduled enforcement, complete the required steps before Salesforce enforces the changes. Track your progress for each release update directly in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34409e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34409e58 ">To view release updates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34409e58 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34409e58 ">To manage release updates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34409e58 ">Manage Release Updates OR Customize Application</td>

          </tr>
        </tbody>
      </table>

To understand how Salesforce displays release updates in Setup and how to read a release update card, see [Get Information About a Release Update](https://help.salesforce.com/s/articleView?id=xcloud.release_updates_view.htm&release=264.0.0&type=5 "Each release update gets a card on the Release Updates page in Setup. Understand how the updates appear in Setup and how to view key information, such as when Salesforce enforces each update, at a glance.").

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_warning.png)

Warning Salesforce recommends that you test each update in a sandbox. If you don't have a sandbox, we recommend that you test each update in production during off-peak hours.

1. From Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**.
2. On the Release Updates page, select an update.
3. Click **Get Started** to act on your update.
    
    For in-progress updates, click **Resume**, and for complete or enforced release updates, click **View Update**.
    
    ![The release update page with details and steps.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/release_update_example.png)
    
    The header (1) at the top of the page includes the name and summary of the release update, plus key information, such as the enforcement timing. Use the three expandable sections (2) to see details about the changes, improvements you can expect, and impact on your org.
    
    On the bottom left of the page (3), the progress bar reflects the percentage of complete steps. If a test run or self-service extensions are available, they appear in this section. Expandable steps (4) provide instruction on how to prepare for the update.
    
    On the bottom right of the page, the Help & Training section (5) includes links to key documentation and resources. For an audit of the actions taken for this release update, see the Update History section (6).
4. Complete each release update step except the last step.
    1. Expand the step and follow the instructions.
    2. After you complete the instructions for each step, click **Mark as Complete**.
        
        ![An example step with the Mark as Complete button circled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/release_update_step.png)
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_tip.png)
        
        Tip You can still complete the release update steps, even after enforcement.
        
        If the Mark as Complete button is inactive, complete the previous steps.
        
        After you mark each step as complete, the progress bar reflects the current status. No other changes occur in your org.
        
        If you erroneously mark a step as complete, click **Mark as Incomplete**. You can't mark a completed step as incomplete when the Enable Test Run option requires that step or after Salesforce enforces the update.
5. When you're ready to test, click **Enable Test Run**, if available.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_warning.png)
    
    Warning You can't enable or disable a test run after the Complete Steps By date. Sandbox org test periods can end before the Complete Steps By date.
    
    The test run applies the changes for this release update to the org. With the test run enabled, verify that your affected customizations work as expected.
    
    The Enable Test Run button isn't available for all release updates. If the button isn't available, follow the steps to implement the changes.
    
    If the Enable Test Run button is inactive, complete the release update steps. For some release updates, the Enable Test Run button is active only after you complete some or all release update steps.
    
    1. To disable the test run, click **Disable Test Run**, if available. This option isn't available for all release updates.
6. If the Enforcement Details section appears with the Request an extension link and you need more time, see [Request an Extension for a Release Update](https://help.salesforce.com/s/articleView?id=xcloud.release_updates_extension.htm&release=264.0.0&type=5 "For some release updates, Salesforce offers a self-service option to postpone the enforcement. To determine whether a self-service extension is available, check the release update details. If an extension is available, you can request an extension from the details page of the release update.").
7. After you finish the steps and your testing, expand the last step and click **Done**.
    
    This option is available only after you complete all other steps in the release update.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note After you confirm that you completed the update, you can't change the completion status of the release update steps.
    
    ![Confirmation dialog for completing the release update steps and testing.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/release_updates_confirm.png)
    
    1. Select the acknowledgments and click **Confirm**.

After you confirm that you completed the update, the release update card moves to the Archived view.

#### See Also

- [Release Updates](https://help.salesforce.com/s/articleView?id=xcloud.release_updates.htm&release=264.0.0&type=5 "Salesforce periodically releases updates that improve the performance, security, logic, and usability of your org, but that can affect your existing customizations. Each update gets a card on the Release Updates page in Setup.")
- [Get Information About a Release Update](https://help.salesforce.com/s/articleView?id=xcloud.release_updates_view.htm&release=264.0.0&type=5 "Each release update gets a card on the Release Updates page in Setup. Understand how the updates appear in Setup and how to view key information, such as when Salesforce enforces each update, at a glance.")