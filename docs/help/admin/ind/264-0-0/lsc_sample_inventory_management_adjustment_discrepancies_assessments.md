---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f06ac8c4974e2d0be62fe9c7f666ec139f3e4ba4f7506b5cd92f417036da3247
title: Discrepancy Adjustments for Inventory Counts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_inventory_management_adjustment_discrepancies_assessments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_adjustment_discrepancies_assessments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b26fbe24c27a521782b482cc0880ea5997d09ea7dd8d5e8d30c412f5c7b5dde
description: When you record a discrepancy in the inventory count, Sample Inventory Management adjusts the system count positively or negatively to match the actual count.
products:
  - Life Sciences
release: "264"
---
# Discrepancy Adjustments for Inventory Counts

When you record a discrepancy in the inventory count, Sample Inventory Management adjusts the system count positively or negatively to match the actual count.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

For example, the admin has allocated 100 units of samples to you—the Total System Count—but when you count the actual disbursement, you have 105 units. To adjust for this discrepancy, Sample Inventory Management automatically records a product transfer of 5 units to the destination location to increase the total system count value.

In the opposite scenario, the admin has allocated 105 units of samples, but you have only 103 units. In this case, Sample Inventory Management transfers 2 units from the source location to reduce the value of the system count

In the Sample Inventory Management Dashboard, the adjustment creates two updates: an assessment count added to the Inventory Count Assessment and an adjustment operation record added to the Inventory Timeline.