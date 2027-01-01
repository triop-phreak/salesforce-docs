---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 916daf3d3b8d9e399e3cf77484723a9a20dfa4720acb031356fd8b4e52718f4f
title: Add or Update Filter Conditions in Omnistudio Data Mappers for Insurance Coexistence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_update_filters_in_data_mappers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_update_filters_in_data_mappers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 211d725e74a6c6995a0272574d469031d4d6719827039ee78dc5c7f1004e7e96
description: Update your existing Omnistudio Data Mappers that process Insurance CRM records to exclude Digital Insurance records. In the Data Mappers that you build for Digital Insurance, add filters to exclude Insurance CRM records.
products:
  - Insurance
release: "264"
---
# Add or Update Filter Conditions in Omnistudio Data Mappers for Insurance Coexistence

Update your existing Omnistudio Data Mappers that process Insurance CRM records to exclude Digital Insurance records. In the Data Mappers that you build for Digital Insurance, add filters to exclude Insurance CRM records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Digital Insurance and Insurance CRM.</td></tr></tbody></table>

In your Data Mappers that process Product, Quote, Insurance Policy, and Claim records for Insurance managed package or Insurance CRM, add filters to exclude Digital Insurance records. Filter the records by record type. Alternatively, filter quotes, insurance policies, and claims based on the value of the Record Source field. The Record Source field is empty for Insurance CRM records, and has the value Digital Insurance for Digital Insurance records.

Include similar filter conditions in the Data Mappers you create for Digital Insurance workflows to exclude records from insurance CRM workflows.

#### See Also

- [Omnistudio Data Mappers](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_dataraptors_45587.htm&language=en_US)