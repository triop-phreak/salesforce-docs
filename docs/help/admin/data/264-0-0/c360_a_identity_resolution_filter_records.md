---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f417c7e49165106c49afa94b7bf91fa9f7a3fb9e8fd900a0801ea945fec9d2d9
title: Filter Source Records for Identity Resolution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_identity_resolution_filter_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_filter_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1598d67f79d2150ab48762e73b43716daa40463f2c7aec09ab6dd213a77742f9
description: Control which source records enter the identity resolution processing pipeline by defining filter conditions on your ruleset's primary data model object. Filters act as a preprocessing gate, so that only records matching your conditions enter the unification pipeline. Using filters helps keep unified profiles clean and reduces credit consumption.
products:
  - Data 360
release: "264"
---
# Filter Source Records for Identity Resolution

Control which source records enter the identity resolution processing pipeline by defining filter conditions on your ruleset's primary data model object. Filters act as a preprocessing gate, so that only records matching your conditions enter the unification pipeline. Using filters helps keep unified profiles clean and reduces credit consumption.

Filters are intended for broad, partition-level segregation. They apply to the primary data model object of a ruleset and aren’t designed for record-level control on high-cardinality fields such as IDs.

## Use Cases

- **Separate B2B and B2C accounts—**If your data space includes both business and consumer accounts in the same Account DMO, add a filter such as RecordType = "B2B" to your B2B ruleset. Accounts that don't match the B2B record type aren't sent to identity resolution for processing by the ruleset.
- **Run a sample dataset to test match rules—**Before running identity resolution on your full dataset, filter by data source to process only a representative sample. Evaluate your match and reconciliation rule results, refine the configuration, and then remove the filter to process the full dataset.
- **Isolate verified data sources—**If you have a high-velocity or lower-quality data source alongside highly verified CRM data, use a filter to include only the verified source in a given ruleset.

## Limits and Considerations

Each ruleset supports up to 3 filter groups with up to 3 field conditions per group. Each filter group applies to the primary data model object of the ruleset.

Use AND/OR logic to combine conditions within and across groups. Standard operators are available for building conditions.

Adding or changing a filter condition on an active ruleset triggers a full reprocessing of the ruleset. To minimize the number of full reruns, pause the ruleset's automated schedule, make all configuration changes, including filter changes, at once, and then resume the schedule.

#### See Also

- [_Salesforce Help_: Create Identity Resolution Rulesets](https://help.salesforce.com/s/articleView?id=data.c360_a_match_rules_configure.htm&release=264.0.0&type=5 "Specify how identity resolution identifies matching records in Data 360.")