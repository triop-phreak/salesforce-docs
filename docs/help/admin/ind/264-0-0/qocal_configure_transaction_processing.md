---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 311609e72677b245e3bf7389174896876e5df1be85e5306739df9146ee5a3fbc
title: Set Up the Transaction Processing Type for Quotes and Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_configure_transaction_processing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_configure_transaction_processing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4b44886f61b8b89145180a70e02384ce495e1de4877844fb95b35324164fed2
description: Define how Revenue Cloud processes transactions by selecting a default Transaction Processing Type (TPT).
products:
  - Revenue Cloud
release: "264"
---
# Set Up the Transaction Processing Type for Quotes and Orders

Define how Revenue Cloud processes transactions by selecting a default Transaction Processing Type (TPT).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105429e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e74 ">To create transaction processing type records and to select a default transaction
              processing type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105429e74 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Set a default processing type for all transactions and define exceptions via the Tooling API. Use these configurations to turn on the Advanced Configurator or skip tax calculations. Help your sales representatives override the default, add the Transaction Type field to quote, and order page layouts.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Select the default transaction type carefully. This action is irreversible after enablement.

1. Create a Transaction Processing Type record and specify preferences that use the [TransactionProcessingType Tooling API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/tooling_api_objects_transactionprocessingtype.htm).
2. From Setup, in the Quick Find box, search for and select **Revenue Settings**.
3. Turn on Transaction processing for quotes and orders.
4. Add the **Transaction Type** field to quote and order page layouts to provide override capabilities. See [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US) and [Modify Field Access Settings](https://help.salesforce.com/s/articleView?id=platform.modifying_field_access_settings.htm&type=5&language=en_US).