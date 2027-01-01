---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ceef5812480635682aa017131c4eb8aa40f5e66e319b48023f247e8774739724
title: Create a Search Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/criteria_based_search_filter_actions_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_actions_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ccdd1b57647d77f3905a1e4320ff72cb3225b3fd0a367d5f293bd6882b57153
description: Configure flows, Lightning web components, or Omniscripts as actions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Search Action

Configure flows, Lightning web components, or Omniscripts as actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, Nonprofit Cloud for Grantmaking, and Public Sector Solutions. View edition availability. <a href="https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_editions_perms.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and required permissions for Criteria-Based Search and Filter.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1965e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1965e67 ">To create a search action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1965e67 ">
              <p>Use Criteria-Based Search and Filter system permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

If you’re setting up a flow-based action, make sure that the flow has the selectedSearchResultRecordIds variable to collect the IDs passed by the search. It must be a collection variable with the data type text and be available outside the flow for input.

If you want to create custom search result actions, create a flow-based action.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-criteria_based_search_filter-264-0-0-production-enus/3d43c33f-7c4d-420d-911f-1a360a5ce244/images/icon_note.png)

Note Admins can use only the predefined Lightning Web Component-based actions to create search result actions.

Use a user-friendly name for the flow or Lightning web component action. For example, if you create an action to send emails to customers, name it Send Email.

1. From Setup, in the Quick Find box, enter Criteria, and then select **Criteria-Based Search and Filter**.
2. On the Action Configuration tab, click **New**.
3. Enter a name for the action button that the user clicks on the search results page.
4. Select the type of action.
    - FlowDefinition
    - LightningWebComponent
    - OmniScript
5. Select the action instance that corresponds to your action type.
6. Select who can see the action: **Internal Users**, **Internal and Partner Users**, or **Internal, Partner and Guest Users**.
7. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-criteria_based_search_filter-264-0-0-production-enus/3d43c33f-7c4d-420d-911f-1a360a5ce244/images/icon_note.png)

Note If you don't select a visibility, the action is available only to internal users.