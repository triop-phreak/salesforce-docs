---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69213008fe1eb515accad74615f585cf118e34024444bb28385741090d1e92a0
title: Channel Revenue Management Data Model Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_data_cloud_data_model_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_data_model_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32e0afe4fa69de072e149cecd59887e796f742498f90c03e8d350b76909b5f91
description: Data model objects (DMOs) store unified incentive data in Data Cloud. You can access standard model objects as part of the package deployment.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Channel Revenue Management Data Model Objects

Data model objects (DMOs) store unified incentive data in Data Cloud. You can access standard model objects as part of the package deployment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

After data is ingested, you map your Data Lake Objects (DLOs) to standard DMOs to map Salesforce CRM data to Data Cloud. This setup replaces traditional objects with high-performance Data Cloud engines during batch transforms.

Data model objects:

- RebateProgram
- RebateProgramMember
- RebateProgramRebateType
- RebateProgramPayoutPeriod
- RebateProgramMemberPayout
- RebateProgramRbtTypPayout
- RebateProgramRbtTypPayoutSrc
- RebatePgmRbtTypeBnftMapping
- RebateProgramRbtTypBenefit
- RebateProgramRbtTypFilter
- RebateProgramRbtTypeProduct
- RebatePrgmMbrPayoutAdjustment
- RebatePayment
- RebateMemberProductAggregate
- Account
- User
- UnitOfMeasure