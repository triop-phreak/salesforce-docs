---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56572529bf6bb6755bfbeef0616892b6673d5698e4b2fb8377cff1f5a716d7e1
title: Enable GCP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_gcp_pair_cg_services.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_gcp_pair_cg_services.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 260d4d6002ffba8ffb69763706647184a834cc1e6effec82f1279dd176464a19
description: CG Cloud Processing Services now extends its support beyond Hyperforce to include hosting data on Google Cloud Platform (GCP). You must have the required Google Cloud Platform feature permissions to enable the GCP substrate.
products:
  - Consumer Goods
release: "264"
---
# Enable GCP

CG Cloud Processing Services now extends its support beyond Hyperforce to include hosting data on Google Cloud Platform (GCP). You must have the required Google Cloud Platform feature permissions to enable the GCP substrate.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note By default AWS is the Hosting Provider for Trade Promotion Management; however, Customers may contact their Account Executive to obtain more information about Trade Promotion Management on Google Cloud Platform as an alternate Hosting Provider, which may be accommodated subject to use case evaluation and availability.

After you have the required licenses, a new tab for GCP appears in the Processing Services Pairing App in your production org. Create support tickets each time you want to enable GCP in a sandbox org.

Ensure that you pair a Hyperforce tenant with CG Processing Services first. Then, configure the tenant Substrate Field in your sales organization, enable GCP in your sales organization, and finally, pair the GCP tenant with CG Processing Services.

- **[Considerations and Limitations for GCP](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_gcp_learn.htm&release=264.0.0&type=5)**  
    If you implement GCP in your Salesforce org, your data is hosted on GCP only in North American regions.
- **[Add the Tenant Substrate Field](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_gcp_page_layout.htm&release=264.0.0&type=5)**  
    Add the Tenant Substrate field to Sales Organization Page Layout and then create a sales organization.
- **[Enable GCP in Your Sales Organization](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_enable_gcp.htm&release=264.0.0&type=5)**  
    After you enable the Google Cloud Platform (GCP) substrate in your sales org, the change can’t be reversed.
- **[Integrate Data From External Systems in GCP](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_gcp_next_steps.htm&release=264.0.0&type=5)**  
    Use only v58 integration APIs or later to set up TPM in your embedded system landscape.