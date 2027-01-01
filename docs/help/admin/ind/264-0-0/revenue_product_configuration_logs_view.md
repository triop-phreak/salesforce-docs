---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76287381e568d31cfd6517460af628573aba8beb35ed2f2cb3bda98c7faa2454
title: Turn On Configuration Logs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_product_configuration_logs_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_product_configuration_logs_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1fcaf854a40952bd76a544fee202c9204bb180b1828ef6243c32d783d8270e2
description: Select a configuration log in the Revenue Cloud Operations Console app to view data on configuration performance.
products:
  - Revenue Cloud
release: "264"
---
# Turn On Configuration Logs

Select a configuration log in the Revenue Cloud Operations Console app to view data on configuration performance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition_rca_only"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d232814e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d232814e79 ">To use configuration logs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232814e79 ">Product configuration Constraints Designer</td>

          </tr>
        </tbody>
      </table>

1. To turn on configuration logs, complete one of these steps.
    1. In Product Configurator, set Configuration Logs to **Enabled**, then save the configuration.
    2. In Product Catalog Management, select ![Configuration Logs button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_config_logs_button_cpm.png).
    3. In Transaction Line Editor, select the Configure with Logging line item action.
2. Open the Revenue Cloud Operations Console app from the App Launcher.
3. On the Home tab, click the Configuration Logs tile.
4. In the Configuration Logs tab, select the timestamp for a configuration log to view data on engine actions performed and the reactions that resulted.
    
    ![Configuration Logs tab showing engine actions, engine action statistics, reactions, reaction details, and reaction statistics](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_configuration_logs_ui.png)
    
    The Configuration Logs tab shows performance data for a selected configuration, including engine actions, engine action statistics, reactions, reaction details, and reaction statistics.