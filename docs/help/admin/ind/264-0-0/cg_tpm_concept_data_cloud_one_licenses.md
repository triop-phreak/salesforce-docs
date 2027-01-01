---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83d00fa01e1d0bce3a9d5275f41445257f2a96dd9ee1fbb2ff605722ca2b0e61
title: Data Cloud One Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_tpm_concept_data_cloud_one_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_tpm_concept_data_cloud_one_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74915e6b4026a976638757a42240c85a872a70f68da545b6283e1c3319b0dd63
description: Review the license requirements for both the home org and the companion org when setting up Data Cloud One.
products:
  - Consumer Goods
release: "264"
---
# Data Cloud One Licenses

Review the license requirements for both the home org and the companion org when setting up Data Cloud One.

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

## Home Org Requirements

The home org is your primary org where Data Cloud is installed.

- Standard Retail Execution and Trade Promotion Management licenses.
- Data Cloud addon license: GenieDataPlatformStarter
- Data Cloud addon license: CdpCompanionConnections

## Companion Org Requirements

The companion org is the Enterprise Edition Salesforce org on the same instance as the Data Cloud home org that connects to the home org to receive shared data.

- Standard Retail Execution and Trade Promotion Management licenses.
- Data Cloud addon license: DataCloudOneCompanion
- User license: Remote Data Cloud User

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)

Important Don’t add standard Data Cloud licenses, such as GenieDataPlatformStarter or CdpCompanionConnections, to the companion org.