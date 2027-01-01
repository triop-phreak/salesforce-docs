---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac9ef5861d7d4db2cb73d0af3ee608a0400f17ce84680e5310ac5eafa44df9c3
title: Add the Criteria-Based Search and Filter Component to a Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/criteria_based_search_filter_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24c3bed0f161adc76f0344c338d9edf41a33649a06c1eaa81cde35ae591d07bd
description: Add the Criteria-Based Search and Filter component to any standard or custom Lightning page, or embed it in a Screen Flow for guided multi-step processes. Users can use the component to search for records by multiple criteria, view and aggregate the results, and then take actions on the results.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add the Criteria-Based Search and Filter Component to a Page

Add the Criteria-Based Search and Filter component to any standard or custom Lightning page, or embed it in a Screen Flow for guided multi-step processes. Users can use the component to search for records by multiple criteria, view and aggregate the results, and then take actions on the results.

### Required Editions

To add CBSF to a Screen Flow, see [Add the Criteria-Based Search and Filter Component to Screen Flows](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_and_filter_component_to_screen_flows.htm&release=264.0.0&type=5 "Embed the Criteria-Based Search and Filter component into guided Screen Flow processes. Users can search and filter records mid-flow, select one or more results, and pass the selected record IDs to subsequent flow steps for downstream processing, record creation, or automation.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, Nonprofit Cloud for Grantmaking, and Public Sector Solutions. View edition availability. <a href="https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_editions_perms.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and required permissions for Criteria-Based Search and Filter.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2969e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2969e80 ">To add a component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2969e80 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Open the page where you want to add the component.
2. Click **Setup**, and click **Edit Page**.
3. From the list of standard components, drag **Criteria-Based Search and Filter** onto the page canvas.
4. In the Properties pane, for Search Configurations, click **Select...**.
5. Move active search criteria configurations from the Available list to the Selected list.
    
    You can add up to five active search configurations to a page. Each configuration is displayed on a separate tab.
6. Click **OK**, and then save your changes and activate the page.
    
    The search criteria fields and search result display fields that the user sees depend on the search criteria configuration. The search results are records in the searchable object.

Sync the data in the searchable object regularly using a flow or a similar mechanism so that users see the most current results.