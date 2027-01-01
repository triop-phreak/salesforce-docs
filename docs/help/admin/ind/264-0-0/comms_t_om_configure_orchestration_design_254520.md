---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1209f3babe1a3f828791c4a8e61c56248c1d1ee1a4f19f6162ae79b5a8b01b48
title: OM Configure Orchestration Design
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_om_configure_orchestration_design_254520.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_om_configure_orchestration_design_254520.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6589c06e4ef855e288b57b112178f7d31d05a7eec1d98ca770d4390d10d4951
description: This permission set provides access to Orchestration Scenarios, Orchestration Plan Definitions, Orchestration Items, and Orchestration Dependency Definitions in Industries Order Management.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# OM Configure Orchestration Design

This permission set provides access to Orchestration Scenarios, Orchestration Plan Definitions, Orchestration Items, and Orchestration Dependency Definitions in Industries Order Management.

The table shows each object and the access this permissions set provides.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d200503e37">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d200503e43">
              <p style="margin-bottom:0;">Access</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d200503e37 ">
              <p style="margin-bottom:0;">Orchestration Plan Definitions</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d200503e43 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete, View All Records,
                Modify All Records</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d200503e37 ">
              <p style="margin-bottom:0;">Orchestration Dependency Definitions</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d200503e43 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete, View All Records,
                Modify All Records</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d200503e37 ">
              <p style="margin-bottom:0;">Orchestration Scenarios</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d200503e43 ">
              <p style="margin-bottom:0;">Read, Create, Edit, Delete, View All Records,
                Modify All Records</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d200503e37 ">
              <p style="margin-bottom:0;">Orchestration Item Definitions</p>
            </td>

            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d200503e43 ">
              <p style="margin-bottom:0;">Read, View All Records</p>
            </td>

          </tr>
        </tbody>
      </table>

## Apex Access

In addition to object-level access, users of the OM Configure Orchestration Design permission set also need access to these Apex classes and pages.

Apex Classes:

- vlocity\_cmt\_\_XOMConditionsJSONMapperController

Apex Pages:

- vlocity\_cmt\_\_XOMOrchestrationScenarioCondition