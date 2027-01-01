---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3683eb1f5e963079ba17164eed56483d5d026bae839714467fd1ddbe5cc6e2c
title: Things to Know About Geocode Data Integration Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/data_dot_com_clean_admin_considerations_for_setting_up_clean_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.data_dot_com_clean_admin_considerations_for_setting_up_clean_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7c75e3516035f24e62f0b532f9305db386d8d0a4ff71f2562d694cacde09969
description: Review considerations for using geocode data integration rules.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Things to Know About Geocode Data Integration Rules

Review considerations for using geocode data integration rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Actions When Geocode Information Is Added to Records

When geocode fields are updated, values in the fields are overwritten.

Visibility of Geocode Information

Geocode information isn’t visible on records. However, you can view it using the Salesforce API. You can also create custom fields that use formulas to show geocode fields on records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-data_quality-264-0-0-production-enus/98dab415-998c-4450-88be-9b47e8e33be5/images/icon_note.png)

Note If you map geocode information (latitude, longitude, and accuracy rating) to custom fields, the custom fields must be text fields. Geocode fields can’t be mapped to other custom field types, including number fields.