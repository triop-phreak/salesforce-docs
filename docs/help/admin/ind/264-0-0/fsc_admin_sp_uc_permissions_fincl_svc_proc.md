---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f1a60a40bb7c3335afaa64d93a4d1685b58da5b7ca80f0af19a8f69dbc2a75d
title: Unified Catalog User Permissions for Financial Service Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_sp_uc_permissions_fincl_svc_proc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_uc_permissions_fincl_svc_proc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31a95a3bfae3271fcce36350e04dfc9c40b9ce8b7b95e1ae618935e99bed7508
description: Review the required permissions for setting up financial service processes in the Unified Catalog and learn how to assign them based on user roles.
products:
  - Financial Services
release: "264"
---
# Unified Catalog User Permissions for Financial Service Processes

Review the required permissions for setting up financial service processes in the Unified Catalog and learn how to assign them based on user roles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Unified Catalog.</td></tr></tbody></table>

To access Unified Catalog features, users require the Unified Catalog Add-On license and the permission set corresponding to their role. This table outlines the specific permission sets required for each persona.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d291237e76"><strong>PERSONA</strong></th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d291237e80"><strong>Permission Set</strong></th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d291237e84"><strong>USE</strong></th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d291237e76 ">Admin</td>

          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d291237e80 ">
            <ul>
              <li>Unified Catalog Admin</li>

              <li>Context Service Admin</li>

            </ul>
          </td>

          <td data-label="USE" class="slds-cell-wrap" style="vertical-align:top;" headers="d291237e84 ">Provides users access to administer the Unified Catalog app and to provide access
            to designers and service reps.</td>

        </tr>
        <tr class="">
          <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d291237e76 ">Designer</td>

          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d291237e80 ">
            <ul>
              <li>Unified Catalog Agent</li>

              <li>Context Service Runtime</li>

              <li>Product Catalog Management Viewer</li>

              <li>Product Discovery User</li>

            </ul>
          </td>

          <td data-label="USE" class="slds-cell-wrap" style="vertical-align:top;" headers="d291237e84 ">Provides users access to use and manage catalog items and service
            processes.</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [_Salesforce Help:_ Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US)