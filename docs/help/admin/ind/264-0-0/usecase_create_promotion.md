---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1bafb7d147fe8d416301a6872677915feaee4aa9cc571a0a9a8c0c688fed1e7
title: "Use Case: Update and Copy Promotion"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/usecase_create_promotion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.usecase_create_promotion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0e03d5130edf8981c05d1c063408fafca27579f94d1cd3a62b39d65d56971f9
description: The KAM agent can copy promotions and update fields on existing promotions by running Promotion BO API workflows. This pilot doesn't support creating or deriving promotions.
products:
  - Consumer Goods
release: "264"
---
# Use Case: Update and Copy Promotion

The KAM agent can copy promotions and update fields on existing promotions by running Promotion BO API workflows. This pilot doesn't support creating or deriving promotions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods
              Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on licenses</p>
          </td>

        </tr>
      </tbody>
    </table>

The KAM agent executes Promotion BO API workflows to handle promotion records. The TPM KAM agent can copy promotions and update certain fields in existing promotions.

This pilot doesn't include creating promotions. It also doesn't include deriving promotions.

## Limits & Considerations

Promotion BO API workflow makes sure that promotion records are handled safely and follow the constraints required for Trade Promotion Management while adjusting to your specific scenarios.

When the KAM agent receives a request to handle promotions, such as updating an existing, or copying an existing one, the agent requests the fields required for performing the action. The request for fields is made to the user before the request to handle promotions is executed.

The KAM agent can perform only actions that have a defined BO API workflow.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example

Utterance:

Copy the Improved Hypermarket Promo promotion to the 2025 business year.

Response:

The promotion has been successfully copied. Here are the details of the promotion.

- P-00000256
- Slogan: Improved Hypermarket Promo
- Promotion Template: Sub Account Promotion
- Date From: 1/6/2025
- Date Thru: 1/26/2025