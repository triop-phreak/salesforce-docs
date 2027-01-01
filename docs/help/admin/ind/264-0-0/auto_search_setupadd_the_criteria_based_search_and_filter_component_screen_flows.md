---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40e54d932a5bc51002668c1d3338d1d13a4f4f852e5d8629e7c7d62ea13f05e3
title: Add the Criteria-Based Search and Filter Component to Screen Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_search_setupadd_the_criteria_based_search_and_filter_component_screen_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_search_setupadd_the_criteria_based_search_and_filter_component_screen_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cf7da30c71c938132dcb99d1e85863d9483aa47a84e17b1883074fce72b59e6
description: Embed the Criteria-Based Search and Filter component into guided Screen Flow processes. Users can search and filter records mid-flow, select one or more results, and pass the selected record IDs to subsequent flow steps for downstream processing, record creation, or automation.
products:
  - Automotive
release: "264"
---
# Add the Criteria-Based Search and Filter Component to Screen Flows

Embed the Criteria-Based Search and Filter component into guided Screen Flow processes. Users can search and filter records mid-flow, select one or more results, and pass the selected record IDs to subsequent flow steps for downstream processing, record creation, or automation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d124487e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124487e63 ">
              <p style="margin-bottom:0;">To add a component to a screen flow:</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124487e63 ">
              <p>Manage Flow</p>
              <p>AND </p>
              <p style="margin-bottom:0;">Use Criteria-Based Search and Filter system permission</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Flow Builder, add or open a **Screen** element in your flow.
2. From the Components panel, drag **Criteria-Based Search and Filter Intake** onto the screen canvas.
3. Configure the component properties:
    
    - Search Configuration (Required): Enter the API name of an active SearchCriteriaConfiguration metadata record (e.g., VehicleInventorySearch). This configuration defines search criteria, filters, and result display. You can reuse configurations from App, Home, or Record pages.
    - Search Context (Optional): Provide JSON to prefill and optionally lock filter fields. Use this to carry forward selections from earlier flow screens (e.g., customer, location, work order). See sample structure below.
    - Maximum Selection (Optional): Enter a number to cap how many records users can select. Leave blank for unlimited selection. Set to 1 for single-record selection. When the limit is exceeded, users see a warning toast. Clicking **Next** while over the limit displays an error and keeps users on the screen. This setting automatically disables "Select all across pages" to prevent exceeding the cap.
4. Connect the **Selected Record IDs** output variable (a collection of record IDs in JSON format) to a flow variable for use in later screens, Apex actions, or record-create elements.
5. Save and activate your flow.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note

- searchCriteriaFieldName: API name of the filter field from your search configuration
- searchFieldCriteriaValueList: Array of values to prefill (supports multiple values for multi-select fields)
- readOnlyFields: Array of field API names that users cannot modify on the screen

The Search Context JSON allows you to create dynamic, context-aware search experiences where earlier flow decisions constrain or guide the search criteria.