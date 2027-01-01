---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 469d6538d12925b7b942ac451a0f3801109ddff0276fe5530ba38992c5be1ea8
title: Autopopulated Join Keys in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_auto_populate_join_keys_in_customer_data_platform.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_auto_populate_join_keys_in_customer_data_platform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d4c64404ac8d21f576568538434cb93d279d528f84a7bf7071dabc8ece59668
description: When you join two or more objects in Insight Builder, the join nodes and join keys are autopopulated based on their relationships in Data 360. A key join is a simple way to join link tables. Autopopulated join nodes make it easy to connect engagement data with a unified profile and override autosuggested joins.
products:
  - Data 360
release: "264"
---
# Autopopulated Join Keys in Data 360

When you join two or more objects in Insight Builder, the join nodes and join keys are autopopulated based on their relationships in Data 360. A key join is a simple way to join link tables. Autopopulated join nodes make it easy to connect engagement data with a unified profile and override autosuggested joins.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

When auto populating join keys in Data 360, keep these guidelines in mind.

- You get join up to three objects between the selected join data model objects (DMO).
- If the relationship exists in Data 360, a one-to-one DMO relationship can autopopulate join keys.
- DMOs, such as a Unified Profile and engagement data, can auto-populate join keys.
- A join between two unified profiles can’t be autopopulated.
- If a join isn’t autopopulated, the original node is returned.