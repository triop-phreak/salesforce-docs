---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acf3382088d6ea4fc82ccac18a2e4e9a23182455167a8300f4f0accb0129eed5
title: Consumer Goods Clouds Processing Service Preview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_processing_service_preview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_processing_service_preview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3574a8ce5ff61233799d7ae7786a617797b2e8e2812806a2d3470d6ebdbafcb3
description: The new versions of Consumer Goods Cloud processing service (CGPS) align with the Salesforce release timelines, and are automatically available in sandbox.
products:
  - Consumer Goods
release: "264"
---
# Consumer Goods Clouds Processing Service Preview

The new versions of Consumer Goods Cloud processing service (CGPS) align with the Salesforce release timelines, and are automatically available in sandbox.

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

For an uninterrupted experience, we support both the old and new version of integration APIs. We recommend that you test the latest version of the integration APIs by adjusting the integration. You have approximately 5 weeks to test the new CGPS version in your sandbox before the production org connects to the new CGPS version.

![Sandbox connecting to new CGPS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/tpm_processing_service_preview_1.png)

After the new CGPS version is available in production, the production org connects to the latest CGPS.

![Production connecting to new CGPS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/tpm_processing_service_preview_2.png)

For more information on release timelines, see [Consumer Goods Release Calendar](https://help.salesforce.com/s/articleView?id=002192961&type=1&language=en_US). For more information on the latest integration APIs, see [Consumer Goods Cloud Integration Service API](https://developer.salesforce.com/docs/industries/rcgps-integration-service/references/rcgintsrvc-apis?meta=Summary).

- **[Sandbox Testing Recommendations for Consumer Goods Processing Service in Summer ’25](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_updates_preview_sandbox.htm&release=264.0.0&type=5)**  
    With the changes introduced in Summer ’25, a few areas of the Consumer Goods Processing Service (CGPS) have changed. To make sure that these features work well in production, we recommend that you test them in your sandbox when the CGPS preview is available.