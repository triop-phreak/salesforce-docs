---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23e731b77fe7282d98db0653dab700a95b16d27e3845f4b9e36d7b06cfd25308
title: Enable GCP in Your Sales Organization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_enable_gcp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_enable_gcp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79941aac385d5e2d33f2ba82353bee68ebce3e997a1dc810f4287a070af64c7e
description: After you enable the Google Cloud Platform (GCP) substrate in your sales org, the change can’t be reversed.
products:
  - Consumer Goods
release: "264"
---
# Enable GCP in Your Sales Organization

After you enable the Google Cloud Platform (GCP) substrate in your sales org, the change can’t be reversed.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note By default AWS is the Hosting Provider for Trade Promotion Management; however, Customers may contact their Account Executive to obtain more information about Trade Promotion Management on Google Cloud Platform as an alternate Hosting Provider, which may be accommodated subject to use case evaluation and availability.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

1. From the App Launcher, find and select **Sales Organization**.
2. Select the sales org on which you want to enable the GCP substrate.
3. Under General Settings, in the Tenant Substrate field, select **GCP**.
4. Save your changes.
    
    A new tab for GCP appears in the Processing Services Pairing App that you can use to pair CG Cloud Processing Services.

#### See Also

- [Pair CG Cloud Processing Services with Your Org](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_tenant_pairing.htm&release=264.0.0&type=5 "When you pair your org with the CG Cloud Processing Services, tenants are created in the CG Cloud Processing Services")