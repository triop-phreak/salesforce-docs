---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfac4959505d9f57d8f60b6e630047c71c3c3daf9be9ef014c767e619e60613f
title: Monitoring Push Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_manage_push_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_manage_push_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12c6bb58d96f2de0ff587a0dd8194b3fa660d5cd38e3fa81b00c64c280bd5da9
description: The cgcloud__Promotion_Push_Status__c object records every executed push promotion. It gives administrators a real-time view of all promotions that are currently processing or are still in the queue.
products:
  - Consumer Goods
release: "264"
---
# Monitoring Push Promotions

The cgcloud\_\_Promotion\_Push\_Status\_\_c object records every executed push promotion. It gives administrators a real-time view of all promotions that are currently processing or are still in the queue.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

Each record stores the processing status. If the PushPromotionExecutionMode custom setting is set to OffPlatform, it also stores the number of child promotions to be generated for each push. Use it to check whether the current processing volume is near the limit of 10,000 child promotions.

#### See Also

- [Consumer Goods Cloud Developer Guide: cgcloud\_\_Promotion\_Push\_Status\_\_c](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_objects_cgcloud__promotion_push_status__c.htm)