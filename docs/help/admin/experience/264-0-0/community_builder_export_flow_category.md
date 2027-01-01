---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 953dc51b8cc258fc5595684cbbdb9b70c4829207f77d6a7a6fae05d9bd39018b
title: Add Flows to a Lightning Bolt Solution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_builder_export_flow_category.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_builder_export_flow_category.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 154c3ed49b2e9299d166c027d80d0d663b00d53cd2ca6c081bd111edf725736d
description: When you want to add flows to a Lightning Bolt Solution, group them into a flow category. Then add one or more flow categories to your solution.
products:
  - Experiences
release: "264"
---
# Add Flows to a Lightning Bolt Solution

When you want to add flows to a Lightning Bolt Solution, group them into a flow category. Then add one or more flow categories to your solution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53516e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="" id="community_builder_export_flow_category__cb_perm_row">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53516e73 ">To create a flow category:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53516e73 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53516e73 ">To create a Lightning Bolt Solution without an Experience Builder template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53516e73 ">Customize Application AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53516e73 ">To create a Lightning Bolt Solution with an Experience Builder template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53516e73 ">Customize Application AND Create and Set Up Experiences AND View Setup and
              Configuration</td>

          </tr>
        </tbody>
      </table>

You can use a Lightning Bolt Solution to publish a turnkey solution on AppExchange, implement a site with a complete solution or new look, or reuse automated processes that use flows.

You can only add active flows to a flow category.

1. From Setup, enter Flow Category in the Quick Find box, and select **Flow Category**.
2. Click **New Flow Category**.
3. Enter your developer name and a description. For the name, only alphanumeric characters and underscores are valid.
4. Choose flows from the list of active flows.
    
    ![add flows to your flow category](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_flow_category.png)
5. Save the flow category.
6. Add the flow category and any custom Lightning apps, Experience Builder templates, or other flow categories that you want to export to a Lightning Bolt Solution.
7. Package the solution to distribute in your orgs or in AppExchange.

#### See Also

- [Flow Builder Tour](https://help.salesforce.com/s/articleView?id=platform.flow_builder.htm&type=5&language=en_US)