---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4475ab21844de7272be27842aef9fbd41fd115715b6f3f920cdab7b6ea86d37e
title: Named Fetch Tree Configuration Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_concept_nft_config_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_concept_nft_config_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d320444b43aef757bd1b8d9fa231c0f8aa7b5b7e1c651507757fe7e2c8dff030
description: Understand the configuration limits of your named fetch trees (NFTs) to configure them correctly.
products:
  - Consumer Goods
release: "264"
---
# Named Fetch Tree Configuration Limits

Understand the configuration limits of your named fetch trees (NFTs) to configure them correctly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
              <strong>Unlimited</strong> editions with Consumer Goods
              Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
              licenses.
            </p>
          </td>

        </tr>
      </tbody>
    </table>

 
| Limitation | Value |
| --- | --- |
| Total number of NFTs that can be stored in a custom setting | 1000 |
| Maximum number of child NFTs including the associated named queries connected to one root ID that are evaluated in one APEX transaction | 7 |
| Maximum number of characters for an NFT Where clause | 1020 |