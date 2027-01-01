---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db1d6387934028430b6d404ced30a24909b30d50c7f531782f74fd3165a82e8a
title: Assign Permission Sets to Ad Sales Admins for Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_roles_ad_sales_admin.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_roles_ad_sales_admin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbdee9033b8baafc0dff97dc7c8b273f7fb016beefd6016576b7a85e58ef9a92
description: Assign ad sales admins the permission they require to add the company's ad placement portfolio, configure targeting options, decide ad placement pricing, and configure document templates and controls of media plans and media proposals.
products:
  - Media
release: "264"
---
# Assign Permission Sets to Ad Sales Admins for Advertising Sales Management

Assign ad sales admins the permission they require to add the company's ad placement portfolio, configure targeting options, decide ad placement pricing, and configure document templates and controls of media plans and media proposals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12083e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12083e65 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12083e65 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Here is the list of permission sets that ad sales admins need:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12083e109">Permission Set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12083e112">Use</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12083e115">Business Requirement</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d12083e109 ">Media Cloud Designer</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d12083e112 ">Provides users access to configure records required for ad sales business.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d12083e115 ">
              <p>Ad sales admins can configure and manage:</p>
              <ul>
                <li>The details of the external ad servers.</li>

                <li>The details of the media properties and ad attributes</li>

                <li>The audience targeting options of the publisher</li>

                <li>The controls that decide the records and fields available for media plans and media
                  proposals</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d12083e109 ">Product Catalog Management Designer</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d12083e112 ">Provides users access to create and manage the products.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d12083e115 ">Ad sales admins can add and manage the publisher's ad product portfolio and
              services.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d12083e109 ">Product Configuration Rules Designer</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d12083e112 ">Provides users access to create product configuration rules.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d12083e115 ">
              <p>Ad sales admins can design rules that decide:</p>
              <ul>
                <li>Eligible attributes for products</li>

                <li>Eligible attribute values for products</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d12083e109 ">Salesforce Pricing Manager</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d12083e112 ">Provides users access to manage product pricing.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d12083e115 ">Ad sales admins can manage the complete pricing strategy of the ad product portfolio
              and services.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d12083e109 ">Rule Engine Designer</td>

            <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d12083e112 ">Provides users access to work with Business Rules Engine capabilities such as
              Expression Sets and Decision Tables.</td>

            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d12083e115 ">
              <p>Ad sales admins can configure: </p>
              <ul>
                <li>Expression sets that are required to decide the price of ad products in media proposals
                  and media plans.</li>

                <li>Decision tables that decide what's displayed to media planners and sales reps on media
                  proposals and media plans.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Open the user record of the ad sales admin.
3. Click **Permission Set Assignments** | **Edit Assignments**.
4. Move these permission sets to the Enabled Permission Sets list:
    - Media Cloud Designer
    - Product Catalog Management Designer
    - Product Configuration Rules Designer
    - Salesforce Pricing Manager
    - Rule Engine Designer
5. Save your changes.

#### See Also

- [_Salesforce Help_: Revenue Cloud Permission Sets](https://help.salesforce.com/s/articleView?id=ind.revenue_cloud_permission_sets_table.htm&language=en_US)