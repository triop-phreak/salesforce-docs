---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e671a7c5da28769260970d6e23c9ed5f02c6dda8673b2142cbf8737f87684e6
title: CacheableFDOInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_cacheablefdointerface_652754.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_cacheablefdointerface_652754.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c76267392e825db6abeef1a586daf4510cef1bd5d7da9e29c03c526243005dd
description: Create and cache baskets that are created during MACD of assets based on the GroupContext. The next time MACD occurs with the same contextShape, it can be fetched from the cached object to reduce processing time.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CacheableFDOInterface

Create and cache baskets that are created during MACD of assets based on the GroupContext. The next time MACD occurs with the same contextShape, it can be fetched from the cached object to reduce processing time.

## Type

Loosely typed

## Triggered When

Invoked by

## Signature

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d373631e52">
              <p style="margin-bottom:0;">Access</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d373631e57">
              <p style="margin-bottom:0;">Signature</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d373631e52 ">
              <p style="margin-bottom:0;">public</p>
            </td>
            <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d373631e57 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">VOIInvoker.invokeMethod('CacheableFDO',methodName, input, output, options)</code></pre>
            </td>
          </tr>
        </tbody>
      </table>

## Default Implementation

CacheableFDOImplementation

## Other Implementations

None

## Input and Output

AssetReferenceKey: The output generated along with the response of the basketOperations API