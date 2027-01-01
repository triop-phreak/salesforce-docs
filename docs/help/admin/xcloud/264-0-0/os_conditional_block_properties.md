---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 707e4d0dc254220fb3391625037eee803e95fab80e83cc1f418b8a9c0b6d6eb0
title: Conditional Block Properties (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_conditional_block_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_conditional_block_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef225fbf6327e9c4ef1028f304d3d4eda3ec4328c266aada800dfc4e4a3f463f
description: For the managed package runtime, these properties are unique to or function in a unique manner in Conditional Blocks. A Conditional Block executes in its entirety if an expression is true, executes one of a set of mutually exclusive conditions defined in the steps it contains, or both.
products:
  - Omnistudio
release: "264"
---
# Conditional Block Properties (Managed Package)

For the managed package runtime, these properties are unique to or function in a unique manner in Conditional Blocks. A Conditional Block executes in its entirety if an expression is true, executes one of a set of mutually exclusive conditions defined in the steps it contains, or both.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d296697e46">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d296697e52">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d296697e46 ">
            <p style="margin-bottom:0;">Execution Conditional Formula</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d296697e52 ">
            <p style="margin-bottom:0;">Specifies that the entire Conditional Block runs only if this formula evaluates to true.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d296697e46 ">
            <p style="margin-bottom:0;">Is If Else Block</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d296697e52 ">
            <p style="margin-bottom:0;">Specifies that all actions within the block except optionally the last have mutually exclusive <strong class="uicontrol">Execution Conditional Formula</strong> values. If the last action has a blank <strong class="uicontrol">Execution Conditional Formula</strong>, it runs only if the <strong class="uicontrol">Execution Conditional Formula</strong> values of all the other actions evaluate to false.</p>
          </td>

        </tr>
      </tbody>
    </table>