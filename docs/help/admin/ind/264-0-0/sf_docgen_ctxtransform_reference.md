---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98e9b2ee4bca8df92d635b018062be232d82d8494ded632aeb9bc35b9c706d34
title: JSON Output Types and Formula Functions for DocGen Transformation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_ctxtransform_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_ctxtransform_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f894296a4e130eb17fbce96a47aae318ad497cf8f9b39f933badcc89184f7363
description: DocGen uses these JSON output types and formula capabilities for transformation.
products:
  - Salesforce Document Generation
release: "264"
---
# JSON Output Types and Formula Functions for DocGen Transformation

DocGen uses these JSON output types and formula capabilities for transformation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## JSON Output Types

  
| Output Type | Description | When to Use |
| --- | --- | --- |
| Simple | Flat structure | For direct mapping when data doesn’t require restructuring |
| Group | Categorized records | In grouped sections when records require grouping by a field or condition |
| Hierarchy | Parent-child structure | For nested data |
| Composite | Combined outputs | For multilevel relationships |

## Supported Transformation Capabilities

  
| Category | Action | Supported Functions |
| --- | --- | --- |
| Arithmetic | Run basic and complex math operations. | +, -, \*, /, ABS, ROUND |
| Logical | Evaluate multiple conditions simultaneously. | AND, OR |
| Comparison | Validate numerical or data thresholds. | \>, <, <=, >=, == |
| Conditional | Implement branching logic and fallbacks. | IF, CASE, ISBLANK, BLANKVALUE |
| String | Merge text for professional output. | CONCAT, SUBSTR, UPPER, TRIM |
| Date and Time | Format and calculate temporal data. | FORMATDATETIME, DATEDIFF, ADDDAYS |
| Relative | Create sequences and cumulative partitions. | ROWNUMBER, RANK, SUM, LAG |