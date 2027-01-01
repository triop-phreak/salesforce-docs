---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa5bf4eb453b222c379b12b74448dc73861ccd7b01f63b99a53c759df4e26536
title: Set Up the Copy Records and Create Report Search Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/criteria_based_search_filter_actions_copy_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_actions_copy_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2f089eeb7e4a9d807ec86cdae9d91c24372cb82ae5662d9c6315c5ef2310555
description: Give users the ability to save and share search result details. Internal users and Experience Cloud users can copy data directly from search results. Internal users can also create a report directly from search results.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up the Copy Records and Create Report Search Actions

Give users the ability to save and share search result details. Internal users and Experience Cloud users can copy data directly from search results. Internal users can also create a report directly from search results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, Nonprofit Cloud for Grantmaking, and Public Sector Solutions. View edition availability. <a href="https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_editions_perms.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and required permissions for Criteria-Based Search and Filter.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d373e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d373e67 ">To create a search action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d373e67 ">
              <p>Use Criteria-Based Search and Filter system permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d373e67 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d373e67 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

## Set Up the Copy Records Search Action

Create a search action that uses the Copy Records Lightning web component.

1. From Setup, in the Quick Find box, enter Criteria, and then select **Criteria-Based Search and Filter**.
2. On the Action Configuration tab, create a search action.
    1. Click **New**.
    2. Enter a descriptive name for the action button.
    3. For the action type, select **LightningWebComponent**.
    4. For the action reference, select **Copy Records**.
3. Save your changes.
    
    Now you can add the new search action to search configurations.

## Set Up the Create Report Search Action

Customize the Create Report flow to use a report template that meets your business needs. Then create a search action that uses your custom flow.

1. In Flow Builder, save the Create Report flow as a new flow.
2. In the ContentDocumentTitle element, for Value, replace `EmptyString` with the title of a content document to use as a template for the report.
3. Save your changes and activate the new version of the flow.
4. From Setup, in the Quick Find box, enter Criteria, and then select **Criteria-Based Search and Filter**.
5. On the Action Configuration tab, create a search action.
    1. Click **New**.
    2. Enter a descriptive name for the action button.
    3. For the action type, select **FlowDefinition**.
    4. For the action reference, select your new flow.
6. Save your changes.
    
    Now you can add the new search action to search configurations.

#### See Also

- [Configure the Search Criteria for a Searchable Object](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_criteria.htm&release=264.0.0&type=5 "Help your users quickly search for records based on multiple criteria and decide how they view the results and what actions they can take.")
- [Flow Builder Tour](https://help.salesforce.com/s/articleView?id=platform.flow_builder.htm&type=5&language=en_US)