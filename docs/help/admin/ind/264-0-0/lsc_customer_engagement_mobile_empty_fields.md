---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abc41f836e2b8b88db5674c371c580831ad058d3a4368a75ac02ea045a4cf91b
title: Understand How the Life Sciences Cloud Mobile App Shows Empty Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_mobile_empty_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_mobile_empty_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab486985168beb840bc5dcba62293e62e236a3adc54ca6c260812997df3a9b4c
description: The Life Sciences Cloud mobile app uses a fixed display for empty fields. You can't configure which placeholder a field shows. The display depends on the field type, and it isn't the same as a blank field on the desktop site.
products:
  - Life Sciences
release: "264"
---
# Understand How the Life Sciences Cloud Mobile App Shows Empty Fields

The Life Sciences Cloud mobile app uses a fixed display for empty fields. You can't configure which placeholder a field shows. The display depends on the field type, and it isn't the same as a blank field on the desktop site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

- An empty date field shows `None`. The label is localized. For example, a Portuguese locale shows `N/D`.
- An empty text formula shows `--`.
- An empty number formula shows `--`. The field shows `0` only when the stored value is 0.
- Other empty read-only fields show `--`.
- Some empty fields stay blank. A blank field is also an empty value, not missing data.

`None`, `N/D`, and `--` aren't stored values. A displayed 0 is a real zero.