---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a68764980ad4561d2a78b8394f47688639529321a36c12b7e5be072038a6e71
title: Configure Rate Cards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_payments_rate_cards_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_payments_rate_cards_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9a0b9e5012827f2cf8417b56c5361db68840fa0ba22018c3e612bb2425e8fb2
description: Salesforce Scheduler determines the price of a service appointment using its related work types and service territories. To set prices for service appointments, select combinations of work types and service territories and then set their base price.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Configure Rate Cards

Salesforce Scheduler determines the price of a service appointment using its related work types and service territories. To set prices for service appointments, select combinations of work types and service territories and then set their base price.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48368e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48368e68 ">To configure rate cards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48368e68 ">Customize Application </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and open the Salesforce Scheduler Setup app.
2. Under the Payments section, click **Configure Payment**.
3. Select the topics and territories for which you want to configure rates.
    1. Select the work types.
    2. Select the service territories.
    3. Click **Next**.
4. Set the rates.
    1. Enter the base price.
        
        Salesforce Scheduler supports only US dollars as the currency.
    2. Click **Next**.
5. Review and confirm the payment information. If it looks good, click **Next** and then **Finish**.