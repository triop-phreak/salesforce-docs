---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f634429136d159c5379e093fe1822626c53b59290e69b64946e904f00cb911c
title: OM Configure DecompositionRelationship Design
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_om_configure_decompositionrelationship_design_254484.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_om_configure_decompositionrelationship_design_254484.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 519f81de2d706691274ff252621e0956aaa6bedf8444675ec79c784628dfbb37
description: This permission set provides access to create and edit Decomposition Relationships between Products in Industries Order Management.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# OM Configure DecompositionRelationship Design

This permission set provides access to create and edit Decomposition Relationships between Products in Industries Order Management.

The table shows the object and the access this permissions set provides.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301001e37">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301001e43">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d301001e37 ">
              <p style="margin-bottom:0;">Decomposition Relationships</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d301001e43 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete, View All Records,
                Modify All Records</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d301001e37 ">
              <p style="margin-bottom:0;">Products</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d301001e43 ">
              <p style="margin-bottom:0;">Read</p>
            </td>

          </tr>
        </tbody>
      </table>

## Apex Access

In addition to object-level access, users of the OM Configure DecompositionRelationship Design permission set also need access to these Apex classes and pages.

Apex Classes:

- vlocity\_cmt\_\_XOMConditionsJSONMapperController

Apex Pages:

- vlocity\_cmt\_\_XOMJSONMapperDecompRel
- vlocity\_cmt\_\_XOMConditionsJSONMapper