---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 853406c411a18ba3ce84155bcfc0b66690e5d80b4806320c944a89dbcc938994
title: Install the Consumer Goods Cloud Service Excellence Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_sales_admin_task_install_consumer_goods_cloud_for_sales_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_sales_admin_task_install_consumer_goods_cloud_for_sales_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa97726cdb2530b52098240a32f6764c7751520719b557cc1f84782cd2f9d014
description: Install the Consumer Goods Cloud Service Excellence package to use the Consumer Goods Cloud for Sales app.
products:
  - Consumer Goods
release: "264"
---
# Install the Consumer Goods Cloud Service Excellence Package

Install the Consumer Goods Cloud Service Excellence package to use the Consumer Goods Cloud for Sales app.

### Required Editions

- Install the Consumer Goods Cloud Managed package.
- To use the Timeline component, enable Timeline in Setup. The console has a preconfigured Timeline component that shows the engagement interaction records for a sales agent.
- You must have these add-on licenses.
    - Consumer Goods Cloud Sales (OR) Consumer Goods Cloud Sales and Service
    - Action Plans
    - Industries Visit
    - CGCloud Processing Services
    - Industries Sales Excellence
    - Penny Perfect Pricing
    - OmniStudio Runtime

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions where Consumer Goods Cloud Sales OR Consumer Goods Cloud Sales and Service is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69424e90">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69424e90 ">To assign permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69424e90 ">
              <p>Assign Permission Sets </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. To install the Consumer Goods Cloud for Sales app, go to [https://sf-industries.my.salesforce-sites.com/cgcloudservice](https://sf-industries.my.salesforce-sites.com/cgcloudservice), and download the package.
2. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)
    
    Note The package isn’t authorized for distribution.
    
    To confirm installation only for Admins, select the **Install for Admins** checkbox.
3. Click **Install**.

#### See Also

- [Install a Package](https://help.salesforce.com/s/articleView?id=xcloud.distribution_installing_packages.htm&type=5&language=en_US)
- [Install or Upgrade Managed Packages](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_install_managed_packages.htm&type=5&language=en_US)