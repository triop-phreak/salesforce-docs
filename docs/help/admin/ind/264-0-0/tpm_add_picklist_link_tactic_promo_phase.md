---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cca400b1c6663913a775d668b1aa841edd038215dcac2ba70401b145c9909b2
title: Add a Promotion Phase Filter to the Link Tactics Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_add_picklist_link_tactic_promo_phase.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_add_picklist_link_tactic_promo_phase.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c64e2657ac3038930a8c046d801300612c160a49027900dd7cc63c7c2e2d3129
description: Go over an example to help you add a promotion phase filter. Use the filter to see tactics for a particular phase of a promotion.
products:
  - Consumer Goods
release: "264"
---
# Add a Promotion Phase Filter to the Link Tactics Page

Go over an example to help you add a promotion phase filter. Use the filter to see tactics for a particular phase of a promotion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49600e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49600e66 ">To add a picklist filter to the Link Tactic page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49600e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. Create a query parameter to specify the promotion phases that you want to view in the filter.
    1. In Setup, find and select **Custom Metadata Types**.
    2. Locate the Query Definitions record and click **Manage Records** next to it.
    3. Click **Filtered Tactic Selection Query**.
    4. Under Query Parameters, click **New**.
    5. For Label, enter Allowed Promotion Phases.
    6. For Name, enter Allowed\_Promotion\_Phases.
    7. For the parameter type, select **Static**.
    8. Use the Query Definition lookup to associate the query parameter with the **Filtered Tactic Selection** query definition.
    9. For the parameter order, enter 13.
        
        Make sure that the parameter order is unique and follows the sequence of the other parameters, if any were added.
    10. Enter a default value for the parameter. For example, test.
    11. For the parameter values, enter the API names of the phases that you want to show in the filter. For example, Planning, Committed, and ForApproval.
        
        Enter each parameter value on a new line.
    12. Save your changes.
2. Modify the query definition to show promotion phase labels.
    1. In Setup, find and select **Custom Metadata Types**.
    2. Locate the Query Definitions record and click **Manage Records** next to it.
    3. Locate Promotion Phase Subquery from the list of records and click **Edit** next to it.
    4. For Field Columns, enter Phase\_\_c and toLabel(Phase\_\_c) on separate lines.
    5. For the Query Footer, enter GROUP BY Phase\_\_c.
    6. Save your changes.
3. To add filtering logic for the promotion phases retrieved by the Promotion Phase Subquery, create a query condition.
    1. In Setup, find and select **Custom Metadata Types**.
    2. Locate the Query Conditions record and click **Manage Records** next to it.
    3. To create a new query condition record, click **New**.
    4. For Label, enter Promotion Valid Phases.
    5. For Name, enter Promotion\_Valid\_Phases.
    6. Select **Active**.
    7. Use the Query Definition lookup to associate the query condition with the **Promotion Phase Subquery** query definition.
    8. For Condition Text, enter `Phase__c IN ({13}) AND Sales_Org__c = {9}`
        
        Here we retrieve only records where the Phase\_\_c field matches the values specified in the 13th query parameter. This parameter is populated with API names of promotion phases Planning, Committed, and ForApproval. Also, only records associated with the sales organization where Sales\_Org\_\_c = 9 are retrieved.
    9. Save your changes.
4. Configure the Query UI to link the query parameter, query condition, and query definition to the user interface.
    1. In Setup, find and select **Custom Metadata Types**.
    2. Locate the Query UI record and click **Manage Records** next to it.
    3. Click **Filtered Tactic Selection Query**.
    4. Locate the Promotion Phase record and click **Edit** next to it.
    5. Use the Dynamic Data Source lookup and set it to **Promotion Phase Subquery**.
    6. Clear any existing value in **Manual Data Source**.
    7. Clear **Use Manual Data Source**.
    8. Save your changes.

#### See Also

- [Customize Your Lists](https://help.salesforce.com/s/articleView?id=ind.tpm_customize_your_lists.htm&release=264.0.0&type=5 "Use custom metadata types to customize columns, filters, and the logic to retrieve the data for lists.")