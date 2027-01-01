---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1138ddb799f3b6c36dad869d97aacf2b59f7ad7c89cc2b5b9055409086eec236
title: Adding a Check on Consumer Goods Cloud-Generated Datasources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ac_addingcheck.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_addingcheck.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61e4f21ffb1db4db95689a0647e2ffce189bfdb08db09b52f01c10eb92c2e6b5
description: Consumer Goods Cloud mobile framework automatically adds an IsDeleted condition to all the modeled data sources. This helps in filtering the deleted records in the Consumer Goods Cloud-generated data sources. This process improves the implementation time of the Consumer Goods Cloud offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# Adding a Check on Consumer Goods Cloud-Generated Datasources

Consumer Goods Cloud mobile framework automatically adds an IsDeleted condition to all the modeled data sources. This helps in filtering the deleted records in the Consumer Goods Cloud-generated data sources. This process improves the implementation time of the Consumer Goods Cloud offline mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

All the tables in the database of Consumer Goods Cloud contain an IsDeleted column. To filter the deleted records, a check on IsDeleted is added in the getDataSource function:

- If the database contains more than one object, then the filter is added to all objects before a join.
- If the database contains only one object, then the filter is added to the query condition.

For manually created data sources, this feature has to be added to the SQL statement.