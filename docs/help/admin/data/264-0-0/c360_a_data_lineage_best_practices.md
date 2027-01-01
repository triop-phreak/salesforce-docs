---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 804e400c75958d7c122baeecc6b2d2b6dc7ca99c4c2c8f5a823fb6d722bd4269
title: Data Lineage Best Practices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_lineage_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_lineage_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00c3f90e618eecfb71d4b914d0cbf2aac3ba7683c15793dec62d1820857dea37
description: Applying these best practices helps maintain consistent data visibility and governance alignment across your organization.
products:
  - Data 360
release: "264"
---
# Data Lineage Best Practices

Applying these best practices helps maintain consistent data visibility and governance alignment across your organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

- Validate lineage accuracy regularly. If the graph doesn’t match expected flows, contact Salesforce Support to rebuild it.
- Use tags consistently. Ensure that key governance tags such as sensitivity or classification are applied at both the object and field level.
- Correlate lineage with policies. Cross check tag-based policies to confirm that access rules align with lineage paths.
- Document critical dependencies. Record major upstream and downstream relationships for high-impact objects to aid troubleshooting.
- Leverage Lineage in reviews. Incorporate lineage insights during data model and policy change reviews to reduce risk.