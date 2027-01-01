---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ad2dcbf507ad756086e5773866096c67e08d3046b74e55758535010a65cd3f1
title: B2B Integrator Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_integrator_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_integrator_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c8869cd1f4e7e7a157a69c17c416f56c3bffab7a9795551fffbf9c3a8ee2572
description: Salesforce provides several system permissions that enable users to integrate their B2B and D2C stores with third-party applications.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# B2B Integrator Permissions

Salesforce provides several system permissions that enable users to integrate their B2B and D2C stores with third-party applications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

The B2B Integrator and Commerce Entitlements Integrator permissions are disabled by default for all users. A Salesforce admin can enable these permissions for specific users by cloning the Commerce Admin permission set and then modifying it.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53561e68">
              <strong>System Permission</strong>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53561e74">
              <strong>Description</strong>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53561e80">
              <strong>Included in These Permission Sets</strong>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="System Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d53561e68 ">B2B Integrator </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53561e74 ">Process integrations and export and import orders from external order
              management systems. </td>

            <td data-label="Included in These Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d53561e80 ">
              <ul>
                <li>Commerce Admin (disabled by default)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="System Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d53561e68 ">Commerce Entitlements Integrator </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53561e74 ">Receive “Modify All Records” permissions for Buyer Group, Buyer Group Member,
              Entitlement Buyer Group, Entitlement Policy, and Entitlement Product objects to
              integrate entitlement data from a third-party system.</td>

            <td data-label="Included in These Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d53561e80 ">
              <ul>
                <li>Commerce Admin (disabled by default)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="System Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d53561e68 ">Commerce Shipment Integrator</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53561e74 ">Access shipment information. A user’s access to order summaries controls the
              user’s access to shipments. </td>

            <td data-label="Included in These Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d53561e80 ">
              <ul>
                <li>Merchandiser (enabled by default)</li>

                <li>Commerce Admin (enabled by default)</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [B2B Commerce Permission Sets](https://help.salesforce.com/s/articleView?id=commerce.comm_perm_sets.htm&release=264.0.0&type=5 "Permissions determine the information users can access and the actions they can take when configuring or shopping at a store. Salesforce provides preconfigured permission sets, which define multiple permissions for internal and external users.")
- [Preconfigured Permission Sets for B2B Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_preconfigured_perm_sets.htm&release=264.0.0&type=5 "Preconfigured permission sets provide B2B users, from customers to admins, with access to required features and functionality. An admin can customize a preconfigured permission set by cloning it and then modifying the individual permissions in the permission set.")