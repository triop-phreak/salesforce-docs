---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1ae50a7cb98321e818db1082b1a8efdf6a444a15c5fe542c567e3f5cce79ca0
title: OM Configure ManualQueue Design
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_om_configure_manualqueue_design_254705.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_om_configure_manualqueue_design_254705.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fabc6c7629c00f46dc7c0d7d4f29239eb431ebe65ebe0eefae42c201174c723c
description: This permission set provides access to Manual Queue functionality, as well as Orchestration Item and Orchestration Plan Definitions in Industries Order Management.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# OM Configure ManualQueue Design

This permission set provides access to Manual Queue functionality, as well as Orchestration Item and Orchestration Plan Definitions in Industries Order Management.

The table shows each object and the access this permissions set provides.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d126286e37">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d126286e43">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d126286e37 ">
              <p style="margin-bottom:0;">Manual Queues</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d126286e43 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete, View All Records,
                Modify All Records</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d126286e37 ">
              <p style="margin-bottom:0;">Manual Queue Assignment Rules</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d126286e43 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete, View All Records,
                Modify All Records</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d126286e37 ">
              <p style="margin-bottom:0;">Manual Queue Members</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d126286e43 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete, View All Records,
                Modify All Records</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d126286e37 ">
              <p style="margin-bottom:0;">Orchestration Item Definitions</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d126286e43 ">
              <p style="margin-bottom:0;">Read, View All Records</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d126286e37 ">
              <p style="margin-bottom:0;">Orchestration Plan Definitions</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d126286e43 ">
              <p style="margin-bottom:0;">Read, View All Records</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d126286e37 ">
              <p style="margin-bottom:0;">Orchestration Items</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d126286e43 ">
              <p style="margin-bottom:0;">Read, View All Records</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d126286e37 ">
              <p style="margin-bottom:0;">Orchestration Plans</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d126286e43 ">
              <p style="margin-bottom:0;">Read, View All Records</p>
            </td>

          </tr>
        </tbody>
      </table>

## Apex Access

In addition to object-level access, users of the OM Configure ManualQueue Design permission set also need access to these Apex classes and pages.

Apex Classes:

- vlocity\_cmt\_\_XOMConditionsJSONMapperController
- vlocity\_cmt\_\_XOMQueueItemsController

Apex Pages:

- vlocity\_cmt\_\_ManualQueueMember
- vlocity\_cmt\_\_AssignmentRuleCondition
- vlocity\_cmt\_\_XomManualQueueMerged