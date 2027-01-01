---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b2231260a9d9b7a389f675c78c4c6d9558dc0aa17a7084dfcda6c6ac37abb48
title: Considerations and Limitations for GCP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_gcp_learn.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_gcp_learn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d8cc695b52467354502b3d8c64caf1a0ed2564ff46edfe2e5510c6ee47aacda
description: If you implement GCP in your Salesforce org, your data is hosted on GCP only in North American regions.
products:
  - Consumer Goods
release: "264"
---
# Considerations and Limitations for GCP

If you implement GCP in your Salesforce org, your data is hosted on GCP only in North American regions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note By default AWS is the Hosting Provider for Trade Promotion Management; however, Customers may contact their Account Executive to obtain more information about Trade Promotion Management on Google Cloud Platform as an alternate Hosting Provider, which may be accommodated subject to use case evaluation and availability.

Consider these limitations before you enable GCP:

- You can enable GCP only for new sales organizations.
- You can’t move your GCP data between sales organizations.
- You can’t revert to Hyperforce after enabling GCP in your sales organization.
- After your GCP license is enabled, use v58 integration endpoints or later. Integration endpoints v1/v2 aren’t compatible, even if Hyperforce is selected as the tenant substrate for a sales organization.
- In addition to the usual limits in Trade Promotion Management, these additional limits apply.
    
    Limits Per Salesforce Org   
    | Dimension | Description | Limit |
    | --- | --- | --- |
    | Sales organizations per Salesforce org | The maximum number of sales organizations that can be run in one Salesforce org. | 2 |
    | Accounts per Salesforce org | The maximum number of TPM-planning customers or accounts in one Salesforce org. | 10 |
    
    Limits Per Sales Organization   
    | Dimension | Description | Limit |
    | --- | --- | --- |
    | Accounts per sales organization | The maximum number of TPM-planning customers or accounts in one sales organization. | 10 |

#### See Also

- [Soft Limits](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_soft_limits.htm&release=264.0.0&type=5 "Consumer Goods Cloud Trade Promotion Management controls some of its processes by using limitations to ensure convenient response times.")