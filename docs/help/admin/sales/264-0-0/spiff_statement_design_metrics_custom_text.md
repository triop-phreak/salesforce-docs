---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75682f6d6a0dcce272a996159a38e5bca73beb05201caa90f71c92876555462a
title: Add Custom Text to Metric Cards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_statement_design_metrics_custom_text.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_statement_design_metrics_custom_text.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4a01c2a64c515535a5b905c50d182a69aa77672435b6e3603d7257933dc0208
description: Personalize messages on rep statements that inform, inspire, and engage your team.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Add Custom Text to Metric Cards

Personalize messages on rep statements that inform, inspire, and engage your team.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27249e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27249e78 ">To add custom text to metric cards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27249e78 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with this permission turned on.</p>
              <p style="margin-bottom:0;">Designer Configuration: Manage</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create a field that stores the statement message. The statement message field can be added to any worksheet in Designer. Enter the message text in a cell the way you want it to appear on the statement.
2. Rename the field on the worksheet to represent the message for which it’s used. Update the display name and its message label on your statements.
    
    ![Metric card message](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_metric_cards_text_message.png)
3. Exit Designer and open a user’s statement where you want to add the metric tile.
4. Click **Edit** and click **Add Tile**.
5. For Metric Type, select **Custom**.
6. For Field, select the display name.
7. For Visualization Type, select **Single Value**.
8. For Size, leave Regular selected so more characters appear in the message.
    
    ![Options for adding a new metric card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_metric_cards_text_add_new.png)
9. Click **Add**.
10. Drag the new card onto the statement and click **Done Editing**.

![Statement with metric card message](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_metric_cards_text_final.png)

Remember that everyone on the plan has the message on their statement. If you want the message to show up on all reps’ statements, add the metric card to an individual on each plan. To change the message monthly, edit the worksheet field and it automatically updates everyone’s message during the next recalculation cycle.