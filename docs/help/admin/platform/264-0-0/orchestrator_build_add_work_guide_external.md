---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2fc52fb191c5a7d909f80479858468d138ee288f6daf8c286ae1bf1aee5d1f93
title: Make Assigned Work Items Accessible on an Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_build_add_work_guide_external.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_build_add_work_guide_external.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c007b310da34301350cab661fcabe4e23bbda20361d130213dd58c205fc0ad6b
description: Add the Orchestration Work Guide component to object detail pages in your Aura and LWR Experience Cloud sites for record types related to interactive steps. Configure the component so that assigned credentialed site visitors can access and complete their work items.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Make Assigned Work Items Accessible on an Experience Cloud Site

Add the Orchestration Work Guide component to object detail pages in your Aura and LWR Experience Cloud sites for record types related to interactive steps. Configure the component so that assigned credentialed site visitors can access and complete their work items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45800e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45800e61 ">To create an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45800e61 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45800e61 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45800e61 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences<p>OR</p>
                </li>

                <li>Be a member of the site AND View Setup and Configuration AND an experience admin,
                  publisher, or builder in that site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45800e61 ">To publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45800e61 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences<p>OR</p>
                </li>

                <li>Be a member of the site AND an experience admin or publisher in that site</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Your org must have Flow Orchestration enabled.

1. In Experience Builder, go to the related object detail page.
2. From the Components panel, drag **Orchestration Work Guide** onto the page.
    1. (Optional) For Title, enter a name for the component to show credentialed site visitors at run time.
    2. (Optional) For Sort Order, select the default sort order for work items.
    3. (Optional) To show the orchestration run name for each work item, select **Show Orchestration Run Name**.
    4. (Optional) To show the orchestration stage name for each work item, select **Show Orchestration Stage Name**.
    5. (Optional) To show the orchestration step name for each work item, select **Show Orchestration Step Name**.
    6. (Optional) To hide the component when the credentialed site visitor has no assigned work items, select **Hide Work Guide When Empty**.
    7. (Optional) To open the next work item from the same orchestration run after a credentialed site visitor completes a work item, select **Automatically Open Next Work Item**.
        
        The default behavior is that the component shows a refreshed list of work items after a credentialed site visitor completes a work item.
3. Save your work.

Add the Orchestration Work Item Object List page to your Aura or LWR site and publish your site. Then activate the orchestration.