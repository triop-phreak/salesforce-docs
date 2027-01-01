---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99058551fd26ecbbca1a43d84ca962e49383766d0a631b75779d82502b262d38
title: Unified Lineage Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_lineage_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_lineage_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0ce44c8fb59df18d61105db8fe6327f1c5a00bde53ccc5c30b33f37a240531e
description: Unified lineage has the following limitations.
products:
  - Data 360
release: "264"
---
# Unified Lineage Limitations

Unified lineage has the following limitations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

Some legacy components have limited field-level visibility.

- Batch transforms created before December 2025 don’t support field-level lineage. In the Unified Lineage interface and API responses, these transforms won’t display field-level mappings between source and target DMOs or DLOs.
- Calculated insights created before December 2025 don’t support field-level lineage. In the Unified Lineage interface and API responses, these calculated insights won’t display field-level mappings between source DMOs or DLOs and target calculated insight objects (CIOs).