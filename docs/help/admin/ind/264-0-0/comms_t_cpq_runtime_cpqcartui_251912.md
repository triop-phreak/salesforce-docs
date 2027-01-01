---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c7d2dcd42df6098de4f44b3f6b2de37fadf106f72b04a48099a3166b8cab676
title: CPQ:Runtime:CPQCartUI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_cpq_runtime_cpqcartui_251912.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_cpq_runtime_cpqcartui_251912.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19a4a977d72b588fa3e13c6fbd46a7d6c4fb9f57b3cb99c8a29cf5e3a00ae2a1
description: This permission set provides access to the CPQ Cart user interface.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CPQ:Runtime:CPQCartUI

This permission set provides access to the CPQ Cart user interface.

## Object Level Access

Recommended level of access for the objects that are part of the CPQ:Runtime:CPQCartUI permission set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d329378e40">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d329378e46">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d329378e40 ">
              <p style="margin-bottom:0;">Vlocity Action</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d329378e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d329378e40 ">
              <p style="margin-bottom:0;">Vlocity Card</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d329378e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d329378e40 ">
              <p style="margin-bottom:0;">Vlocity UI Facet</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d329378e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d329378e40 ">
              <p style="margin-bottom:0;">Vlocity UI Layout</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d329378e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d329378e40 ">
              <p style="margin-bottom:0;">Vlocity UI Section</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d329378e46 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d329378e40 ">
              <p style="margin-bottom:0;">Vlocity UI Template</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d329378e46 ">
              <p style="margin-bottom:0;">Read, Create, Update, Delete</p>
            </td>

          </tr>
        </tbody>
      </table>

## Other Access

In addition to object-level access, users of the CPQ:Runtime:CPQCartUI permission set also need access to Apex classes and Visualforce pages.

- Apex Pages
    
    - vlocity\_cmt\_\_HybridCPQ
    - vlocity\_cmt\_\_MultiServiceCPQRedirect
    - vlocity\_cmt\_\_MultiServiceHybridCPQ
    - vlocity\_cmt\_\_OpportunityLaunchHybridCPQ
    - vlocity\_cmt\_\_OrderLaunchHybridCPQ
    - vlocity\_cmt\_\_QuoteLaunchHybridCPQ
    - vlocity\_cmt\_\_UserCustomLabels