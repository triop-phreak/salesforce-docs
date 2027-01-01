---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49f1914571c6e5ce30c5b0abeae53da7462cf39b190d69faab0e1e09abfaf5be
title: Enable the CRM Analytics REST API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_setup_rest_api_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_setup_rest_api_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48ab7ca477892f2c3976197faa626f9a00e4e1f0b559a902de3357f5ba535747
description: You can access CRM Analytics datasets and lenses programmatically using the CRM Analytics REST API. Selecting this option overrides the "APIEnabled" permission for individual users and gives all CRM Analytics users (including Experience Cloud sites users) access to the API.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Enable the CRM Analytics REST API

You can access CRM Analytics datasets and lenses programmatically using the CRM Analytics REST API. Selecting this option overrides the "APIEnabled" permission for individual users and gives all CRM Analytics users (including Experience Cloud sites users) access to the API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62711e73">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62711e73 ">To modify settings:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62711e73 ">
                <span>Manage CRM Analytics</span>
              </td>

            </tr>
          </tbody>
        </table>

1. From Setup, enter Analytics in the Quick Find box, then select **Settings**.
2. Select Grant all users access to Wave API.
3. Click **Save**.

For complete information about the API, see the [CRM Analytics REST API Developer Guide](https://developer.salesforce.com/docs/platform/crm-analytics/guide/bi-rest-overview.html).