---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 749c45038ccb768ddc526302d3116e53ef627517e8bf28987ba658aadd153c1d
title: Create a Rate-Based Fund Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_create_an_rbf_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_an_rbf_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cda9e932f35aef1eec2848a38b40eff576f3aba68915583abf58b65859ad5b7
description: A rate-based fund (RBF) template is the blueprint to create a rate-based fund, and determines the fund type of the associated RBF.
products:
  - Consumer Goods
release: "264"
---
# Create a Rate-Based Fund Template

A rate-based fund (RBF) template is the blueprint to create a rate-based fund, and determines the fund type of the associated RBF.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61218e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61218e66 ">To create a rate-based fund template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61218e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **RBF Templates**.
2. Click **New**.
3. Enter the name and description for the template.
4. Enter a short code that’s used while data is integrated with a third-party system.
    
    For example, if in a third-party system, a fund is identified as abc, then enter abc as the short code.
5. Select **Active**.
6. In Fund type, select the fund template for the fund where the RBF deposits are added.
7. Enter a number for sort.
    
    During RBF creation, the system shows the RBF templates in order according to the sort value. Templates with an empty sort value appear first on the list.
8. Select a rate type.
9. Select a sales organization.
10. Select a KPI set that applies to the RBF.
    
    Only the KPI sets whose Usage you select as Rate-based Funding appear.
11. To enable KPI filtering in the RBF hierarchy grid, select a KPI subset.
12. Select the KPI that represents the total calculated value.
13. For Condition Source KPI, select the KPI that is used to calculate the rate of the RBF.
14. For Condition Target KPI, select the KPI where the calculated rate is saved.
15. Save your changes.