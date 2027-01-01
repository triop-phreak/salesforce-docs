---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00fcec3937823413ad3ca4eb0c67faeb17640f06af61564a2903c750cb08c69d
title: Roll Up Only the Lowest-Tier Values in Hierarchy Nodes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_dpe_exclude_parent_value.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_dpe_exclude_parent_value.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26116d22d14a092179a733913730b0dfbbd320ce4084e36ab083e429b7ccda62
description: Choose whether a parent record's value counts toward its hierarchical rollup total in on-demand definitions. Exclude parent record values so that an aggregate field rolls up only the lowest-tier values from records with no children. Use this option when only the lowest-level records carry the values you want to combine across varying hierarchy depths. Previously, a hierarchical aggregate always included every record's own value.
products:
  - Cross Cloud
release: "264"
---
# Roll Up Only the Lowest-Tier Values in Hierarchy Nodes

Choose whether a parent record's value counts toward its hierarchical rollup total in on-demand definitions. Exclude parent record values so that an aggregate field rolls up only the lowest-tier values from records with no children. Use this option when only the lowest-level records carry the values you want to combine across varying hierarchy depths. Previously, a hierarchical aggregate always included every record's own value.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Unlimited, and Developer editions where Data Processing Engine and Data Processing Engine On Demand are available.

**Who:** To use this feature, you need the Run Data Processing Engine Definitions On Demand permission set.

**How:** In the Data Processing Engine builder, open an on-demand definition and add a Hierarchy node. For each aggregate field where you want to exclude the parent's value, select **Include only the lowest-tier values**.

#### See Also

- [_Salesforce Help_: Aggregate Data Across Multilevel Hierarchies in Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_hierarchical_aggregation.htm&language=en_US)