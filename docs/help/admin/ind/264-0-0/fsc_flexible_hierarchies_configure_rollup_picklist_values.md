---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e02cf3588ea6ebf3e167ec6711cf42cde19381a82eb5df0a669b624925b2c17c
title: Add Picklist Values to Node Measure Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies_configure_rollup_picklist_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_configure_rollup_picklist_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4937df903bfa946a4b86e313ea4e5c066dc2a4ddc88e1c5ce244f4bc5613bff
description: To configure summary rollup metrics, add picklist values to the Node Measure Type field on the Flexible Hierarchy Node Summary object according to your business requirements. A node measure type indicates the categories that your hierarchy summarizes, such as total account balance or total opportunities.
products:
  - Financial Services
release: "264"
---
# Add Picklist Values to Node Measure Type

To configure summary rollup metrics, add picklist values to the Node Measure Type field on the Flexible Hierarchy Node Summary object according to your business requirements. A node measure type indicates the categories that your hierarchy summarizes, such as total account balance or total opportunities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Unlimited</strong> and <strong>Agentforce</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d62670e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62670e68 ">To add picklist values to the Node Measure Type field:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62670e68 ">
              <p>Flexible Hierarchy Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application permission</p>
            </td>

          </tr>
        </tbody>
      </table>

Identify the node measure types required to configure summary rollup metrics for hierarchy nodes, and [add these measure types as the picklist values to the Node Measure Type field of the Flexible Hierarchy Node Summary](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&language=en_US) object.