---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23eaddeb61cb122c108c6352e3b06d2b76b1c45b6145f11079626e39ae961d79
title: Cache Block Properties (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_cache_block_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_cache_block_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc8ed2bc34ef521cb5bce4e282dbfa54dc29b6a841df2fe9a307a45489e10b01
description: For the managed package runtime, these properties are unique to or function in a unique manner in Cache Blocks. Use Cache Blocks if some parts of the Integration Procedure update data and therefore shouldn't be cached, or if different cached data should expire at different times.
products:
  - Omnistudio
release: "264"
---
# Cache Block Properties (Managed Package)

For the managed package runtime, these properties are unique to or function in a unique manner in Cache Blocks. Use Cache Blocks if some parts of the Integration Procedure update data and therefore shouldn't be cached, or if different cached data should expire at different times.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d218866e46">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d218866e52">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d218866e46 ">
            <p style="margin-bottom:0;">Salesforce Platform Cache Type</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d218866e52 ">
            <p>Specifies the cache type:</p>
            <ul>
              <li>
                <p><strong class="uicontrol">Session Cache</strong> — For data related to users and their login sessions</p>
              </li>

              <li>
                <p><strong class="uicontrol">Org Cache</strong> — For all other types of data</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d218866e46 ">
            <p style="margin-bottom:0;">Time To Live In Minutes</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d218866e52 ">
            <p>Determines how long data remains in the cache. The minimum value is 5. Default and maximum values depend on the cache type:</p>
            <ul>
              <li>
                <p><strong class="uicontrol">Session Cache</strong> — The default value is 5. The maximum value is 480, equivalent to 8 hours. However, the cache is cleared when the user's session expires.</p>
              </li>

              <li>
                <p><strong class="uicontrol">Org Cache</strong> — The default value is 5. The maximum value is 2880, equivalent to 48 hours.</p>
              </li>

            </ul>
            <p style="margin-bottom:0;">Top-level caching overrides Cache Block caching for the duration of the top-level <strong class="uicontrol">Time To Live In Minutes</strong> value.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d218866e46 ">
            <p style="margin-bottom:0;">Cache Keys</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d218866e52 ">
            <p style="margin-bottom:0;">Configurable Key/Value pairs to be stored in the cache. Enter a Key and set the Value to the response of an Action within the Cache Block. The value can use merge field syntax, percentage signs on either side of the node name, to access that response. Cache keys are available, or scoped, only within the Cache Block.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d218866e46 ">
            <p style="margin-bottom:0;">Cache Block Output</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d218866e52 ">
            <p style="margin-bottom:0;">Configurable Key/Value pairs to be available to subsequent Integration Procedure steps. Enter a Key and set the Value to the response of an Action within the Cache Block. The value can use merge field syntax, percentage signs on either side of the node name, to access that response.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d218866e46 ">
            <p style="margin-bottom:0;">Refresh Cache Conditional Formula</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d218866e52 ">
            <p style="margin-bottom:0;">If the formula evaluates to true, forces data to be saved to the cache.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d218866e46 ">
            <p style="margin-bottom:0;">Ignore Cache Conditional Formula</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d218866e52 ">
            <p style="margin-bottom:0;">If the formula evaluates to true, neither clears nor saves data to the cache.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d218866e46 ">
            <p style="margin-bottom:0;">Add to Cache Conditional Formula</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d218866e52 ">
            <p style="margin-bottom:0;">If the formula evaluates to true, saves data to the cache. If false, does not cache data.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d218866e46 ">
            <p style="margin-bottom:0;">Fail On Step Error</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d218866e52 ">
            <p style="margin-bottom:0;">If this box is checked in a step within the Cache Block and that step fails, no data is cached.</p>
          </td>

        </tr>
      </tbody>
    </table>