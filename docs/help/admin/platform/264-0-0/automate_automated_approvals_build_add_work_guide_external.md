---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0e19b8179770432822dcad12cb04d966d9c45c0ac9506a4d00ecf9871e9bacd
title: Make Assigned Approval Work Items Accessible on an Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_build_add_work_guide_external.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_build_add_work_guide_external.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0224238283c79f4ac38726df8f0040b9760be5dd7a16fe64db67ef7d7530fd49
description: Add the Orchestration Work Guide component to the related record page in your Aura and LWR sites for record types referenced by approval steps.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Make Assigned Approval Work Items Accessible on an Experience Cloud Site

Add the Orchestration Work Guide component to the related record page in your Aura and LWR sites for record types referenced by approval steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67614e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67614e61 ">To create an Experience Cloud site: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67614e61 ">
              <p>Create and Set Up Experiences </p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and
                Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67614e61 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67614e61 ">
              <ul>
                <li>Be a member of the site<p>AND</p>Create and Set Up Experiences</li>

                <li>OR</li>

                <li>Be a member of the site AND an experience admin, publisher, or builder in that
                  site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67614e61 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67614e61 ">
              <ul>
                <li>Be a member of the site<p>AND</p>Create and Set Up Experiences</li>

                <li>OR</li>

                <li>Be a member of the site AND an experience admin or publisher in that site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67614e61 ">To run a flow in an Experience Builder site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67614e61 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

Your org must have Flow Approval Processes enabled.

1. In Experience Builder, go to the related object detail page.
2. From the Components panel, drag **Orchestration Work Guide** onto the page layout.
    1. (Optional) For Title, enter a name for the component to show users at run time.
    2. (Optional) For Sort Order, select the default sort order for approval work items.
    3. (Optional) To show the name of the running flow approval process for each work item, select **Show Orchestration Run Name**.
    4. (Optional) To show the flow approval process stage name for each approval work item, select **Show Orchestration Stage Name**.
    5. (Optional) To show the flow approval process step name for each approval work item, select **Show Orchestration Step Name**.
    6. (Optional) To hide the component when the user has no assigned work items, select **Hide Work Guide When Empty**.
    7. (Optional) To open the next work item from the same running flow approval process after a user completes an approval work item, select **Automatically Open Next Work Item**.
        
        The default behavior is that the component shows a refreshed list of work items after a user completes a work item.
3. Save your work.

Add the Approval Work Item Object List page to your Aura or LWR site and make sure that the site is published. Then activate the flow approval process.