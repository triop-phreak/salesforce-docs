---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed67dbdf0cc32e0b4a863ded390f8c4c04469118cd62463c16afd82b517ba7b8
title: Product Service Campaign Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_psc_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_psc_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbf9df51b5760a7d9141c30f579ff5775c297be3ed771a176f00743950ace190
description: Salesforce admins, service managers, and service agents require permissions to create and manage product service campaigns and actionable lists.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Product Service Campaign Permissions

Salesforce admins, service managers, and service agents require permissions to create and manage product service campaigns and actionable lists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

Review the permission sets that each persona needs to set up and use Product Service Campaign.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23245e73">Persona</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23245e76">What They Do</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23245e79">Permission Set</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d23245e73 ">Admin</td>

          <td data-label="What They Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d23245e76 ">Admins set up product service campaigns, actionable lists, and the data sources
            for actionable lists. They create data processing engine definitions and actionable
            list definitions.</td>

          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d23245e79 ">
            <ul>
              <li>Actionable Segmentation</li>

              <li>Data Pipelines Base User</li>

              <li>Query for Data Pipelines</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d23245e73 ">Service Manager</td>

          <td data-label="What They Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d23245e76 ">Service managers create product service campaigns, create actionable lists that
            contain impacted assets, and add the assets to the product service campaign.</td>

          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d23245e79 ">
            <ul>
              <li>Actionable Segmentation</li>

              <li>Query for Data Pipelines</li>

              <li>Product Service Campaign</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d23245e73 ">Service Agent</td>

          <td data-label="What They Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d23245e76 ">Service agents create work orders and return orders to track the work to be
            performed on assets. They generate work orders for selected or all items in product
            service campaign. They use the actionable lists for the product service campaign to
            perform outreach activities.</td>

          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d23245e79 ">
            <ul>
              <li>Actionable Segmentation</li>

              <li>Product Service Campaign</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

To enable Asset Lifecycle Management, the IndustriesFieldServiceAddOn license is required.

To set up and use actionable lists, admins, service managers, and service agents need access to Actionable List, Actionable List Column, and other objects for actionable lists. The object permissions aren't included in the Actionable Segmentation permission set. You can grant these object permissions by creating a permission set or by editing the profiles of the relevant users.

To set up and use actionable lists by using Data Cloud segments, admins and service managers need Data Cloud permissions. See [Data Cloud Standard Permission Sets](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5&language=en_US)