---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16b00e63d1fee704c0622fa8070d8d535d228884e7dc1b1a957dc45c8813abb3
title: Set Up Cache for Calculation Matrices for Performance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_cache_for_calculation_matrices_for_performance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_cache_for_calculation_matrices_for_performance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30c2a3e57df195dbb1f6c5ddc2f247bca9bfdb9a39196945ad1c80671d64e171
description: To optimize performance for large calculation matrices or pricing plans that have many attribute-based pricing steps, you can cache your calculation matrices in the platform cache.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Set Up Cache for Calculation Matrices for Performance

To optimize performance for large calculation matrices or pricing plans that have many attribute-based pricing steps, you can cache your calculation matrices in the platform cache.

Caching is not needed for all calculation matrices. Small to medium-sized matrices will likely be quite fast. Salesforce recommends implementing your attribute-based pricing solution without a cache at first and creating the cache if additional speed is required.

The PricingPlanHelper Apex class caches calculation matrix data using the key `AttrMatrixMap + {Matrix Id}`, for example, AttrMatrixMapa1K46000002FATaE, in a custom org cache partition.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Calculation matrix data is not cached in the CPQPartition that is part of the CME managed package.

After you have implemented the caching feature, you must clear the cache every time you make a change to your calculation matrices to ensure your changes are reflected at runtime.

To cache your calculation matrices, create a custom partition in the platform cache, and then create a custom setting that stores the name of the custom partition as follows. The PricingPlanHelper.cls then detects your custom setting and stores your calculation matrices in the cache.

1. Create a custom partition:
    1. Go to Setup, and then type platform cache in the **Quick Find** search dialog box.
    2. Click **New Platform Cache Partition**.
    3. In the **Detail** section, enter the following information.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d125160e109">
                      <p style="margin-bottom:0;">Field</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d125160e115">
                      <p style="margin-bottom:0;">Value</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d125160e121">
                      <p style="margin-bottom:0;">Description</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d125160e109 ">
                      <p style="margin-bottom:0;">Label</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d125160e115 ">
                      <p style="margin-bottom:0;">
                        <kbd>AttributePricingPartition</kbd>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d125160e121 ">
                      <p style="margin-bottom:0;">The label to be displayed for this partition.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d125160e109 ">
                      <p style="margin-bottom:0;">Name</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d125160e115 ">
                      <p style="margin-bottom:0;">
                        <kbd>AttributePricingPartition</kbd>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d125160e121 ">
                      <p style="margin-bottom:0;">The name of this partition. This value must be entered in the CPQ Configuration custom setting.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d125160e109 ">
                      <p style="margin-bottom:0;">Default Partition</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d125160e115 ">
                      <p style="margin-bottom:0;">Do not select.</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d125160e121 ">&nbsp;</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d125160e109 ">
                      <p style="margin-bottom:0;">Description</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d125160e115 ">
                      <p style="margin-bottom:0;">
                        <kbd>Stores calculation matrices for attribute based pricing.</kbd>
                      </p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d125160e121 ">&nbsp;</td>

                  </tr>
                </tbody>
              </table>
    4. In the **Capacity** section, under Org Cache Allocation specify the amount of cache for the PricingPlanHelper Apex class to use. Do not enter an allocation amount for the session cache since it is not used by the PricingPlanHelper.cls
2. Create the **AttrMatrixInfoCachePartition** custom setting.
    1. Go to the **Vlocity CMT Administration** tab.
    2. In the **Custom Settings** area, click **CPQ Configuration Setup**.
    3. Scroll to the bottom of the page, and click **Add**.
    4. In the first box, enter AttrMatrixInfoCachePartition.
    5. In the second box, enter AttributePricingPartition (or the name of the partition you created above).
    6. Click **Save**.