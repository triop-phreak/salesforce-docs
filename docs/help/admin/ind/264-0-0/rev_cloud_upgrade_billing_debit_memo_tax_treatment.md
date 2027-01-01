---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 270112245c6f0d4bb32aeb214c51ddf4e77ac2c573298634ee218c6c7ae65229
title: Debit Memo Tax Treatment ID
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_cloud_upgrade_billing_debit_memo_tax_treatment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_billing_debit_memo_tax_treatment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1555d7b5fb93b2cbcda3cb4dfefcea4d97e3090dc4a9f13f5c1a01ce0ce07d3
description: Starting Summer ’26, the Tax Treatment Id field must be explicitly mapped when creating Debit Memo and Debit Memo Line records.
products:
  - Revenue Cloud
release: "264"
---
# Debit Memo Tax Treatment ID

Starting Summer ’26, the Tax Treatment Id field must be explicitly mapped when creating Debit Memo and Debit Memo Line records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

Any integrations or processes that create Debit Memo and Debit Memo Line records must be updated to include an explicit Tax Treatment Id value. This field is editable on draft and posted debit memos, and the tax engine of the tax treatment is used to match across all Debit Memo Line records.