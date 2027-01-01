---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a51f94c18cf07ba48d920b2c4cebbad8fba039c8dbaf79a53206f12ca682c2e9
title: Move an Opportunity to the Next Stage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/opp_move_next_stage.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.opp_move_next_stage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a35afc528148923d3785936631519bca7cb4eaf417e3d40663390e8c0cec731
description: Update your deal as it moves closer to closing. Accurate stage information is important for forecasting, reporting, and ultimately meeting your quota.
products:
  - Sales Cloud
release: "264"
---
# Move an Opportunity to the Next Stage

Update your deal as it moves closer to closing. Accurate stage information is important for forecasting, reporting, and ultimately meeting your quota.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: all editions for orgs created before Summer ’09</p>
              <p style="margin-bottom:0;">Available in:
                <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for orgs
                created in Summer ’09 and later
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8550e83">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8550e83 ">To create opportunities:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8550e83 ">Create on Opportunities</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8550e83 ">To view opportunities:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8550e83 ">View on Opportunities</td>

          </tr>
        </tbody>
      </table>

In Lightning Experience, move an opportunity to the next stage by taking any of these actions.

- From an open opportunity, select the new stage on the Sales Path and then click **Mark as Current**, or click **Mark Stage as Complete**
- From the Opportunity Kanban view, find the opportunity whose stage you want to update and drag its card to the next stage column.

In Salesforce Classic, edit the opportunity and select the new stage in the Stage field.

#### See Also

- [Manage Opportunity Stage to Forecast Category Mappings for Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.faq_forecasts_category_mapping.htm&type=5&language=en_US)