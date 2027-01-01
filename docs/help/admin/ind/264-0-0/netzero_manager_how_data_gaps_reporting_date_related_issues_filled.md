---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac3afc462e8a5a876dec2433cd8a99fc154b9e772129f88ef5fada50e87f4472
title: How are Data Gaps From Reporting Date Related Issues Filled?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_how_data_gaps_reporting_date_related_issues_filled.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_how_data_gaps_reporting_date_related_issues_filled.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04fb4cd1fa7012509f822245eca13176f769b14c3ea6fd95a3c34177608ea58c
description: Energy use records that are associated with a carbon footprint record can have issues with their reporting dates, creating data gaps.
products:
  - Net Zero
release: "264"
---
# How are Data Gaps From Reporting Date Related Issues Filled?

Energy use records that are associated with a carbon footprint record can have issues with their reporting dates, creating data gaps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To identify the energy use records with date issues, the data-gap-filling process looks for these gaps in the records:

- Missing Dates: The Report Start Date or Report End Date is missing.
- Records Outside Date Range: The reporting period isn’t within the carbon footprint reporting period.
- Overlapping Dates: The Report Start Date or Report End Date overlaps with the Report Start Date or Report End Date of other energy use records.

To resolve the data gaps, modify the Report Start Date and Report End Date of the energy use records.