---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7637668d09ce66b3fd51abd78720790e09582ec92d550fafbfe268f71b6a5d5
title: Get Help for Salesforce Trade Promotion Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d58d2a414438e7d8ef54e362f83b4550ee35b5bf91598557e4203462b95d8f54
description: Trade Promotion Management (TPM) helps you plan, execute, and measure promotions for retailers across the full promotion lifecycle, using an architecture that syncs data between Salesforce and a processing service for KPI calculations.
products:
  - Consumer Goods
release: "264"
---
# Get Help for Salesforce Trade Promotion Management

Trade Promotion Management (TPM) helps you plan, execute, and measure promotions for retailers across the full promotion lifecycle, using an architecture that syncs data between Salesforce and a processing service for KPI calculations.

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

Trade Promotion Management (TPM) helps you oversee the promotions that you run for your retailers, from planning to completion, to ensure that each promotion achieves its objectives.

Use TPM to streamline your team’s efforts, overcome the complexities of running several promotions concurrently, and unlock maximum results.

Here’s how TPM can help you manage each phase of the promotion lifecycle.

![TPM process](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/tpm_process.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note For TPM usage restrictions, see [the Salesforce contractual restrictions document](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/misc/sales-service-contractual-restrictions.pdf).

Business process data, such as data related to account, product, sales organization, assortments, promotions, and claims, is stored in Salesforce. Data that is used for P&L calculations, such as KPIs, is stored in a processing service.

Here’s a simplified version of TPM architecture.

![TPM architecture](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/tpm_architecture.png)

In Salesforce, data is stored in corresponding objects, which are then synchronized with the processing service using the SF Data Sync process.

Use integration APIs to load data in processing services. You can update the data in processing services after a TPM calculation process is complete. Processing service tables are generic and contains different data characteristics, and so the data is stored based on their type and usage. Use KPIs to retrieve data from processing services.

#### See Also

- [Trade Promotion Management (TPM)](https://www.salesforce.com/consumer-goods/trade-promotion-management-software/guide/)