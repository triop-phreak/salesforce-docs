---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92fc39251a0a8850d2b150fdd47a741926b3e72effc4b59b533322245f5adf8f
title: View and Act on Web Recommendations on the ARC Einstein Relationship Insights Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_arc_admin_view_eri_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_arc_admin_view_eri_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f65a2413b1de0adba503c26393fb21a2c134c67b6415f3db0cebd14a398faa20
description: Select a record on the ARC Relationship Graph to view and act on web recommendations in the ARC Einstein Relationship Insights component.
products:
  - Financial Services
release: "264"
---
# View and Act on Web Recommendations on the ARC Einstein Relationship Insights Component

Select a record on the ARC Relationship Graph to view and act on web recommendations in the ARC Einstein Relationship Insights component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d180354e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180354e72 ">To view ARC Einstein Relationships Insights</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180354e72 ">
              <p>Financial Services Cloud Extension OR FSC Sales</p>
              <p>AND</p>
              <p>FSC Package</p>
              <p>AND</p>
              <p>Einstein Relationship Insights Starter</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Einstein Relationship Insights Growth</p>
            </td>

          </tr>
        </tbody>
      </table>

For example, on an ARC Relationship Graph, click an account record to see its relationship insights. In the chart view, the colorful recommendations are records in your Salesforce org and the gray recommendations are new. Take actions such as link a recommendation to the record or create a record.

1. Navigate to a record page and click the ARC graph tab.
2. Select an account or contact record card.
3. In the ARC Einstein Relationship Insights component, view web recommendations for the selected record.
4. On the component, click the toggle to switch from the graphical version to the smart tags version.
5. To create a record, click the plus icon on a gray web recommendation.
    1. Select Object Type and click **Next**.
    2. Select record type and click **Next**.
    3. Details from the selected web recommendation are populated in the record window.
        
        ![ERI New Account Business](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/arc/arc_eri_component_new_record.PNG)
    4. Add more details as needed.
    5. To create the record, click **Save**.
6. Link the new record to the record selected on the ARC graph. In the New Relationship window:
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note To link records, the Financial Services Cloud Managed Package must be installed in your Salesforce Org. If you can’t complete these steps, contact your Salesforce admin for help.
    
    1. Confirm that the first record is the one that you want to link to the new record.
    2. Confirm that the second record is the record that you created.
    3. To link the two records, select the related role.
    4. Select **Active**.
    5. Select an Association Type.
    6. Click **Save**.![New Account-Account Relationship record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/arc/arc_eri_component_new_relationship.png)
    
    The new record displays on the ARC graph.![New ERI record on ARC graph.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/arc/arc_eri_component_new_aar.png)

#### See Also

- [Einstein Relationship Insights on an ARC Graph](https://help.salesforce.com/s/articleView?id=ind.fsc_arc_admin_einstein_relationship_insights.htm&release=264.0.0&type=5 "Show Account and Contact record web recommendations in ARC using the ARC Einstein Relationship Insights component. Get deeper relationship insights to build stronger customer relationships. View the recommendations as smart tags or a graph.")
- [Create Expanded Account Relationships in Group Builder](https://help.salesforce.com/s/articleView?id=ind.fsc_create_expanded_aar.htm&type=5&language=en_US)
- [Set Up Relationship Groups](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rel_group.htm&type=5&language=en_US)