---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d290f9050da3364de9029f0d3e033370eec2a3ea364e74005d7a93d968e26f6
title: Add the Criteria-Based Search and Filter Component to Screen Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/criteria_based_search_and_filter_component_to_screen_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_and_filter_component_to_screen_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b86fa688da74c1c80f1f18e23a417870defa9fca9a0018d062e9a80a29fc7188
description: Embed the Criteria-Based Search and Filter component into guided Screen Flow processes. Users can search and filter records mid-flow, select one or more results, and pass the selected record IDs to subsequent flow steps for downstream processing, record creation, or automation.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add the Criteria-Based Search and Filter Component to Screen Flows

Embed the Criteria-Based Search and Filter component into guided Screen Flow processes. Users can search and filter records mid-flow, select one or more results, and pass the selected record IDs to subsequent flow steps for downstream processing, record creation, or automation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, Nonprofit Cloud for Grantmaking, and Public Sector Solutions. View edition availability. <a href="https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_editions_perms.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and required permissions for Criteria-Based Search and Filter.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3650e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3650e69 ">To add a component to a screen flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3650e69 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3650e69 ">To add a Criteria-Based Search and Filter component to a screen flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3650e69 ">Use Criteria-Based Search and Filter system permission</td>

          </tr>
        </tbody>
      </table>

1. In Flow Builder, add or open a **Screen** element in your flow.
2. From the Components panel, drag **Criteria-Based Search and Filter Intake** onto the screen canvas.
3. Configure the component properties:
    
    - **Search Configuration** (Required): Enter the API name of an active SearchCriteriaConfiguration metadata record (e.g., VehicleInventorySearch). This configuration defines search criteria, filters, and result display. You can reuse configurations from App, Home, or Record pages.
    - **Search Context** (Optional): Provide JSON to prefill and optionally lock filter fields. Use this to carry forward selections from earlier flow screens (e.g., customer, location, work order). See sample structure below.
    - **Maximum Selection** (Optional): Enter a number to cap how many records users can select. Leave blank for unlimited selection. Set to 1 for single-record selection. When the limit is exceeded, users see a warning toast. Clicking Next while over the limit displays an error and keeps users on the screen. This setting automatically disables "Select all across pages" to prevent exceeding the cap.
    
    For additional considerations, including search result limits and maximum selection, see [Considerations for Using Criteria-Based Search and Filter](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_prereqs.htm&release=264.0.0&type=5 "Review these considerations before you implement and use Criteria-Based Search and Filter.").
4. Connect the Selected Record IDs output variable (a JSON-encoded string of record IDs) to a Text flow variable for use in later screens, Apex actions, or record-create elements. To use the IDs as a collection (for example, in a record-create loop), parse the JSON string first.
5. Save and activate your flow.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-criteria_based_search_filter-264-0-0-production-enus/3d43c33f-7c4d-420d-911f-1a360a5ce244/images/icon_example.png)

Example

**Sample Search Context JSON**

```
{
  "searchCriteria": [
    {
      "searchCriteriaFieldName": "ExteriorColor",
      "searchFieldCriteriaValueList": [
        "Red"
      ]
    }
  ],
  "readOnlyFields": [
    "ExteriorColor"
  ]
}
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-criteria_based_search_filter-264-0-0-production-enus/3d43c33f-7c4d-420d-911f-1a360a5ce244/images/icon_note.png)

Note

- searchCriteriaFieldName: API name of the filter field from your search configuration
- searchFieldCriteriaValueList: Array of values to prefill (supports multiple values for multi-select fields)
- readOnlyFields: Array of field API names that users cannot modify on the screen

The Search Context JSON allows you to create dynamic, context-aware search experiences where earlier flow decisions constrain or guide the search criteria.