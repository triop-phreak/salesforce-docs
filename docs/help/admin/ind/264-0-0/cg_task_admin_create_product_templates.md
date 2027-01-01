---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b251a2740cfc39f8674b02eb1e6d5580df5b7e94ab4c203eff633ffe87373180
title: Create Consumer Goods Cloud Product Templates (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_product_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_product_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aee807de951c6b7c7cd9ff9ce95e43e835c3200e1df68831c972c2782ef78882
description: Product templates are the blueprints for creating products. Product templates specify the basic characteristics of products that can be created by using a template.
products:
  - Consumer Goods
release: "264"
---
# Create Consumer Goods Cloud Product Templates (Enhanced Model)

Product templates are the blueprints for creating products. Product templates specify the basic characteristics of products that can be created by using a template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76796e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76796e64 ">To create product templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76796e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From App Launcher, find and select **Product Templates**, and then click **New**.
2. Select a record type, and then click **Next**.
3. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76796e129">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76796e132">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d76796e129 d76796e132 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d76796e129 ">Product Template Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76796e132 ">Name of the product template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d76796e129 ">Active</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76796e132 ">Indicates if a template is active. You can use only active templates to create
                  products.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d76796e129 ">Price Required</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76796e132 ">Determines whether to add the price for a product.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d76796e129 ">Record Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76796e132 ">Indicates if the record is a product or product group.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d76796e129 ">Sales Org</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76796e132 ">Sales org of the product template. This field is editable only during
                  creation.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d76796e129 d76796e132 ">Description</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d76796e129 ">Description Language 1/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76796e132 ">Description of a product template in the languages configured for the sales org.
                </td>

              </tr>
            </tbody>
          </table>
4. Save your changes.