---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1207ef1b05188dd151eb1ce222cc0ad1486813236dff11501a71a5610420bc08
title: Setup Email Notifications for Account Forecasts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/af_admin_notifications_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.af_admin_notifications_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a522535448fc864764b584c38a442ab0026093ee810722a49d0afaa088945bd
description: Set up contact information to send notifications along with suggested next steps in case automated processes fail.
products:
  - Manufacturing
release: "264"
---
# Setup Email Notifications for Account Forecasts

Set up contact information to send notifications along with suggested next steps in case automated processes fail.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note

There’s a newer version of forecasting available called Advanced Account Forecasting. To learn about how the features are different, review this [comparison](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_comparison_pictoral_concept.htm&release=264.0.0&type=5 "Compare Account Forecasting and Advanced Account Forecasting to make an informed decision about the feature you want to use for account forecast calculations in your org. We recommend that you enable only one of these features in your org based on your decision."). For new implementations, use [Advanced Account Forecasting](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_parent_concept.htm&release=264.0.0&type=5 "Generate comprehensive, multi-horizon forecasts for sales, operations, inventory, service, and other aspects of your business. Tailor your forecasting configurations to your objectives to generate accurate, relevant forecasts. Generate forecasts based on the data sources of your choice, such as opportunities, orders, and sales agreements, and define sophisticated calculation logic. Help different teams collaborate on forecasts and fine-tune forecasts."). For existing implementations, plan your [migration](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_migrate_af.htm&release=264.0.0&type=5 "You can use Advanced Account Forecasting to generate forecasts based on opportunities, orders, sales agreements, historical orders, and any other custom measures considering all aspects of business from Salesforce and beyond. If you’re an existing customer using Account Forecasting, follow these steps to migrate to Advanced Account Forecasting.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78100e96">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78100e96 ">To modify email addresses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78100e96 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

In case of any forecast setting modifications, depending on the change, forecast is either automatically regenerated or recalculated for all accounts. An email with details of the failed automated process and suggested next actions is sent to the primary and secondary contacts that you provide. Emails are sent in case any of the following processes fail:

- If forecast formulas are modified, forecast is recalculated for all current and future periods.
- If forecast display settings are modified, all active forecast records are expired and replaced with new regenerated records..

1. In Setup, search for Account Forecasting in the Quick Find box.
2. In Feature Settings, under Manufacturing, select Account Forecasting.
3. In the Email Notifications section, add the email addresses of a primary contact and a secondary contact if required..