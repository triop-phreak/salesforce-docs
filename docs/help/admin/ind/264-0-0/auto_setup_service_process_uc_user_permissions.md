---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f10fc238657a75cbaa6ea87c7da4401b1f4fe7f6d913125ef768d108caff31d
title: Unified Catalog User Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_setup_service_process_uc_user_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_setup_service_process_uc_user_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16f8f56c57f2316bf201351cb846b6628aa96ee8e09ce21e50b3471cbc2a968b
description: Review the required permissions for setting up Automotive finance service processes in the Unified Catalog and learn how to assign them based on user roles.
products:
  - Automotive
release: "264"
---
# Unified Catalog User Permissions

Review the required permissions for setting up Automotive finance service processes in the Unified Catalog and learn how to assign them based on user roles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52192e64">Persona</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52192e67">Permission Set</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52192e70">Use</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d52192e64 ">Admin</td>

          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d52192e67 ">
            <ul>
              <li>Unified Catalog Admin</li>

              <li>Context Service Admin</li>

            </ul>
          </td>

          <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d52192e70 ">Provides users access to administer the Unified Catalog app and to provide access
            to designers and service reps.</td>

        </tr>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d52192e64 ">Designer</td>

          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d52192e67 ">
            <ul>
              <li>Unified Catalog Agent</li>

              <li>Context Service Runtime</li>

              <li>Product Catalog Management Viewer</li>

            </ul>
          </td>

          <td data-label="Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d52192e70 ">Provides users access to use and manage catalog items and service
            processes.</td>

        </tr>
      </tbody>
    </table>