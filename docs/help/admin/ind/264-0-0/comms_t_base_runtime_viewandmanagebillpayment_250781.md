---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0055f3a2ffdf78742482ebd9dd2cbcad50ae45971c556cf4c7810a72454b206
title: Base:Runtime:ViewAndManageBillPayment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_base_runtime_viewandmanagebillpayment_250781.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_base_runtime_viewandmanagebillpayment_250781.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80f37aee1f69c851bf3fa9120359e66378dfbfe851b76caa802fb2b10108bdd5
description: This permission set provides access to view and manage payment methods and bill payment related objects.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Base:Runtime:ViewAndManageBillPayment

This permission set provides access to view and manage payment methods and bill payment related objects.

## Object Level Access

Recommended level of access for the objects that are part of the Base:Runtime:ViewAndManageBillPayment permission set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d326590e40">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d326590e46">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d326590e40 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d326590e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d326590e40 ">
              <p style="margin-bottom:0;">Order</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d326590e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d326590e40 ">
              <p style="margin-bottom:0;">Order Payment</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d326590e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d326590e40 ">
              <p style="margin-bottom:0;">Payment Adjustment</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d326590e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d326590e40 ">
              <p style="margin-bottom:0;">Payment Method</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d326590e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d326590e40 ">
              <p style="margin-bottom:0;">Payment Plan</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d326590e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d326590e40 ">
              <p style="margin-bottom:0;">Statement</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d326590e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d326590e40 ">
              <p style="margin-bottom:0;">Statement Line Item</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d326590e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Delete</p>
            </td>

          </tr>
        </tbody>
      </table>

## Other Access

In addition to object-level access, users of the Base:Runtime:ViewAndManageBillPayment permission set also have access to Apex classes, custom metadata, applications, system permissions, and so on. Here's the complete list of recommended permissions.

- Apex Pages
    
    - vlocity\_cmt\_\_PaymentMethod
    - vlocity\_cmt\_\_PaymentMethodDetail
    - vlocity\_cmt.CustomLabelTranslationController