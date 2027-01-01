---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 115c7d0c9e1b866afbecfb801cab1f07c134d8240c7f1388ab0bb422ca3bd08d
title: Using the Join Node
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_using_the_join_node.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_using_the_join_node.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da745cea8adc53b76fe383ea7e683d997f52c735fcc6a2b6f4eda097cb074946
description: The Join node combines data from multiple sources based on shared values. A column represents a category of information, such as an opportunity source or account name.
products:
  - Data 360
release: "264"
---
# Using the Join Node

The Join node combines data from multiple sources based on shared values. A column represents a category of information, such as an opportunity source or account name.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Inner join</td><td class="slds-cell-wrap" style="vertical-align:top;">Returns matching field values from the two selected columns.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Left join</td><td class="slds-cell-wrap" style="vertical-align:top;">Returns matching field values from the left column and the matched records from the right column.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Right join</td><td class="slds-cell-wrap" style="vertical-align:top;">Returns matching field values from the right column and the matched fields from the left column.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Full join</td><td class="slds-cell-wrap" style="vertical-align:top;">Returns matching field values when there’s a match in either the left or right column.</td></tr></tbody></table>