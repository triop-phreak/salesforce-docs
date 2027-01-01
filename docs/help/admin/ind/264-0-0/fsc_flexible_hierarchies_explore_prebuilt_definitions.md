---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d12d350f368fa2576eacf026eedd8c96dd796bf3cae24e63e97e7c9fb9a799fa
title: Predefined Data Processing Engine Definitions for Summary Rollups in Flexible Hierarchies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies_explore_prebuilt_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_explore_prebuilt_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52a154c08112c5cf87c4cc6a998fafa7744d87f83fad29bfecc9517efdc937c7
description: Explore the predefined Data Processing Engine definitions provided to roll up account and contact opportunities with Data 360 or CRM Analytics. Understand how each definition functions and when to use it.
products:
  - Financial Services
release: "264"
---
# Predefined Data Processing Engine Definitions for Summary Rollups in Flexible Hierarchies

Explore the predefined Data Processing Engine definitions provided to roll up account and contact opportunities with Data 360 or CRM Analytics. Understand how each definition functions and when to use it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Unlimited</strong> and <strong>Agentforce</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

Flexible Hierarchies includes these predefined Data Processing Engine definitions.

- Roll Up Account and Contact Opportunities with Data Cloud
- Roll Up Contact Opportunities with Data Cloud
- Roll Up Account and Contact Opportunities with CRM Analytics
- Roll Up Contact Opportunities with CRM Analytics

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Access to these standard definitions depends on Data Cloud Runtime and CRM Analytics Runtime availability. The Roll Up Account and Contact Opportunities with Data Cloud and the Roll Up Account and Contact Opportunities with CRM Analytics Runtime definitions use deduplication to prevent double-counting opportunities that appear at multiple hierarchy levels.

Select between predefined and custom Data Processing Engine definitions according to your business requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d286439e92">Scenario</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d286439e95">Recommended Approach</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d286439e92 ">You want to roll up Opportunity Amount for Account and/or Contact nodes</td>

          <td data-label="Recommended Approach" class="slds-cell-wrap" style="vertical-align:top;" headers="d286439e95 ">
            <p>Use a predefined definition. Clone it, and make these changes. </p>
            <ul>
              <li>Enter your hierarchy type API name in the Filter Nodes, save the changes, and
                activate it.</li>

              <li>Add picklist values to the Node Measure Type field on the Flexible Hierarchy
                Node Summary object. Make sure that <code>NodeMeasureType</code> value in
                this node exactly matches the picklist value you added to the Flexible Hierarchy
                Node Summary object. A mismatch causes rollup values to appear as null.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d286439e92 ">You want to roll up a different value, such as Financial Account balance</td>

          <td data-label="Recommended Approach" class="slds-cell-wrap" style="vertical-align:top;" headers="d286439e95 ">Clone a predefined definition and customize the data source and join nodes to
            point to the new object.</td>

        </tr>
        <tr class="">
          <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d286439e92 ">You want to filter opportunities, such as only Closed Won opportunities</td>

          <td data-label="Recommended Approach" class="slds-cell-wrap" style="vertical-align:top;" headers="d286439e95 ">Clone a predefined definition and add a filter node after the data source
            node.</td>

        </tr>
        <tr class="">
          <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d286439e92 ">You have a completely different node type or measure type</td>

          <td data-label="Recommended Approach" class="slds-cell-wrap" style="vertical-align:top;" headers="d286439e95 ">Clone a predefined definition and update the Formula node (Format Node
            Contributions and Measures) to set the correct measure type value.</td>

        </tr>
        <tr class="">
          <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d286439e92 ">Your transform logic is significantly different from the predefined
            definitions</td>

          <td data-label="Recommended Approach" class="slds-cell-wrap" style="vertical-align:top;" headers="d286439e95 ">Create a new Data Processing Engine definition. Make sure to select Flexible
            Hierarchy as the process type and Flexible Hierarchy Node Summary as the writeback
            object.</td>

        </tr>
      </tbody>
    </table>

To understand how the rollup logic works, review the node-by-node explanation of the predefined definition, [Roll Up Account and Contact Opportunities With Data Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_example_summary_rollup.htm&language=en_US). When customizing these predefined definitions, consider these key nodes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d286439e182">Node</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d286439e185">What it Does</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d286439e188">When to Customize</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d286439e182 ">Filter Nodes for Hierarchy Type</td>

          <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d286439e185 ">Filters data to include only records relevant to your hierarchy type</td>

          <td data-label="When to Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d286439e188 "><strong>Always required</strong> Enter the API name of your hierarchy type in the filter
            condition.</td>

        </tr>
        <tr class="">
          <td data-label="Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d286439e182 ">Join Opportunities and Accounts / Join Opportunities and Contacts</td>

          <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d286439e185 ">Links source records to hierarchy nodes using the reference record ID</td>

          <td data-label="When to Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d286439e188 ">Customize if you're rolling up a different object (for example, Financial Account
            or Financial Balance). Update the join keys to match the new object's relationship
            fields.</td>

        </tr>
        <tr class="">
          <td data-label="Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d286439e182 ">Merge Opportunities (Append node)</td>

          <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d286439e185 ">Combines account-linked and contact-linked opportunity records into a single
            dataset</td>

          <td data-label="When to Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d286439e188 ">Customize or remove if your hierarchy uses only one node type (for example, only
            Contact nodes).</td>

        </tr>
        <tr class="">
          <td data-label="Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d286439e182 ">Format Node Contributions and Measures (Formula node)</td>

          <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d286439e185 ">Assigns the Node Measure Type value and sets null contributions to zero</td>

          <td data-label="When to Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d286439e188 ">
            <p><strong>Always required</strong>
            </p>
            <ul>
              <li>Add picklist values to the Node Measure Type field on the Flexible Hierarchy
                Node Summary object.</li>

              <li>Make sure the <code>NodeMeasureType</code> value in this node exactly
                matches the picklist value you added to the Flexible Hierarchy Node Summary
                object. A mismatch causes rollup values to appear as null.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d286439e182 ">Data source nodes (Load objects)</td>

          <td data-label="What it Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d286439e185 ">Load the source records—for example, Opportunity, Account, Contact, Flexible
            Hierarchy Node</td>

          <td data-label="When to Customize" class="slds-cell-wrap" style="vertical-align:top;" headers="d286439e188 ">Customize if you're rolling up a different source object. Update to load the
            correct object and select the relevant fields.</td>

        </tr>
      </tbody>
    </table>

- **[Explore the Roll Up Account and Contact Opportunities Data Processing Engine Definition](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_example_summary_rollup.htm&release=264.0.0&type=5)**  
    Explore a practical example of analyzing the predefined Data Processing Engine definition, Roll Up Account and Contact Opportunities With Data 360. Included with Flexible Hierarchies, this definition rolls up opportunity amounts linked to account and contact nodes.