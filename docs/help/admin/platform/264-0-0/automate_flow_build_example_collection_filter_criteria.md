---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ed7ed5b36ca5b47ea2ca9078f2f99b42f43d3fea2e23c6abc5d15a54efd3b06
title: Retrieve Filtered Records from a Collection Without a Loop
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_example_collection_filter_criteria.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_collection_filter_criteria.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ba07870ea6f2f58d705e1450b9badbdb3a8f9fdcbc0a016ba16b76ac867fae3
description: Use Collection Filter Criteria to retrieve closed-won opportunities from a collection. Sort them by amount, then save them to a variable without building a Loop element.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Retrieve Filtered Records from a Collection Without a Loop

Use Collection Filter Criteria to retrieve closed-won opportunities from a collection. Sort them by amount, then save them to a variable without building a Loop element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d173001e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="" id="automate_flow_build_example_collection_filter_criteria__d4089e752">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d173001e61 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d173001e61 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

Create a screen flow with a Get Records element named Get Opportunities that retrieves all the opportunities for an account. The element stores the opportunities in a record collection.

In this example, a screen flow shows a sales rep the closed-won opportunities for an account, with the largest deals first. Filtering and sorting a collection by using Loop, Decision, and Assignment elements can cause flow performance problems, including errors from exceeding the CPU time limit. Instead, use a Collection Filter Criteria resource that returns only the closed-won opportunities from the collection, sorted by amount.

The steps that create and assign the resource also work in an autolaunched flow. Use the values from this example to follow along, and substitute your own values to filter another collection.

1. To store the closed-won opportunities, create a collection variable. In the Toolbox, click **New Resource**, and select **Variable**.
    1. For **API Name**, enter WonOpportunities.
    2. For **Data Type**, select **Record**, and select **Allow multiple values (collection)**.
    3. For **Object**, select **Opportunity**, and click **Done**.
2. In the Toolbox, click **New Resource**, and select **Collection Filter Criteria**.
3. For **API Name**, enter FilterWonOpportunities. Optionally, enter a description.
4. For **Data Source**, select **Opportunities from Get Opportunities**.
5. Under **Sort Conditions**, for **Sort By**, select **Amount**, and for **Sort Order**, select **Descending**.
    
    To sort by another field, click **Add Condition**. The flow applies sort conditions in the order that they appear.
6. Under **Filter Conditions**, select **All Conditions Are Met**, and add a condition for closed-won opportunities.
    1. For **Resource**, select **Stage** from the opportunities in **Get Opportunities**.
    2. For **Operator**, select **Equals**.
    3. For **Value**, enter Closed Won.
7. Click **Done**.
8. After the Get Records element, add an Assignment element.
9. In the Assignment element, assign the filtered collection to the variable.
    
    1. For **Variable**, select **WonOpportunities**.
    2. For **Operator**, select **Equals**.
    3. For **Value**, select **FilterWonOpportunities**.
    
    When the Assignment element runs, **WonOpportunities** contains only the closed-won opportunities, sorted from the largest amount to the smallest.
10. In a screen flow, after the Assignment element, add a screen with a Data Table component.
11. For **Source Collection**, select **WonOpportunities**.
12. Save the flow.
13. To test the flow, click **Debug**.
    
    The Data Table lists the account's closed-won opportunities, largest first.

#### See Also

- [Collection Filter Criteria Resource](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources_collection_filter_criteria.htm&release=264.0.0&type=5 "Sort a collection and return only the items that meet your criteria, without building a Loop element.")
- [Assignment Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_assignment.htm&release=264.0.0&type=5 "Set values in variables, including collection variables, record variables, record collection variables, and global variables.")
- [Troubleshoot APEX\_CPU\_TIME\_LIMIT\_EXCEEDED Errors in Flows](https://help.salesforce.com/s/articleView?id=platform.automate_flow_troubleshoot_cpu_limit.htm&release=264.0.0&type=5 "When a transaction consumes too much CPU time, Salesforce throws an APEX_CPU_TIME_LIMIT_EXCEEDED error. Flows share this limit with every other automation in the same transaction, including Apex triggers.")
- [Flow Bulkification in Transactions](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_bulkification.htm&release=264.0.0&type=5 "When a flow runs for multiple records at the same time, Salesforce creates one flow interview per record. Bulkification groups similar operations when interviews for the same flow reach the same element, helping the transaction use fewer queries and statements.")