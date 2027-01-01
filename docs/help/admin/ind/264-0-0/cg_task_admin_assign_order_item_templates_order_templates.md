---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fe2840543d2d6f25fdbcfd7f1d6a5ddf0c6ce8d8d2bf4b846d158c3c29bdb64
title: Assign Order Item Templates to Order Templates (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_assign_order_item_templates_order_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_assign_order_item_templates_order_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b944e210d4caea7d4643cbb773625dc1fba4e713e79dc99dfd4c1cc6270db91b
description: To add order items to orders, associate the order item template to an order template.
products:
  - Consumer Goods
release: "264"
---
# Assign Order Item Templates to Order Templates (Enhanced Model)

To add order items to orders, associate the order item template to an order template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17437e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17437e64 ">To assign order item templates to order templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17437e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Order Templates**.
2. Select a template.
3. In the Order Item Order Template Associations related list, click **New**.
4. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17437e132">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17437e135">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d17437e132 d17437e135 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d17437e132 ">Order Template Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17437e135 ">Name of the order template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d17437e132 ">Order Item Template</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17437e135 ">
                  <p>Name of the order item template. </p>
                  <p style="margin-bottom:0;">The sales org of the order item template and the
                    order template must be the same.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d17437e132 ">Main</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17437e135 ">Indicates whether an order item template is the main order item template of an order
                  template. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d17437e132 ">Check Uniqueness</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17437e135 ">Indicates whether a product can appear multiple times in an order disposal list
                  using the same order item template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d17437e132 ">Valid From</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17437e135 ">Start date of the validity period of an order item-order template
                  association.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d17437e132 ">Valid Thru</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17437e135 ">End date of the validity period of an order item-order template association.</td>

              </tr>
            </tbody>
          </table>
5. Save your changes.