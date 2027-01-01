---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa9a7759c86bb0503d57197c26f587d9fed04de140387a9fc590306a11f6b68d
title: Session Extension in Real-Time Data Graphs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_sess_ext_data_graphs.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_sess_ext_data_graphs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2206d56f87749de59f76181be1ff1741dfdb212971cb37514c6e96c68219fdab
description: To maintain consistency between a real-time data graph and a standard data graph, session extension preserves your data for a longer period while the standard graph updates.
products:
  - Data 360
release: "264"
---
# Session Extension in Real-Time Data Graphs

To maintain consistency between a real-time data graph and a standard data graph, session extension preserves your data for a longer period while the standard graph updates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

This ensures you won't lose any valuable information at the end of a session. Session extension can sometimes delay the availability of lake house updates in your real-time data graph. Additionally, by keeping your data graph fresh, you can trust that the information you see is always up-to-date and accurately reflects the latest changes in your data sources. This is achieved through an automated update process that periodically refreshes the data graph. These updates occur in the background and minimize disruption to your ongoing sessions.

#### See Also

- [_Salesforce Help_: Record Caching and User Session Length in Real-Time Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_record_caching_in_rt_data_graphs.htm&release=264.0.0&type=5 "Configure your real-time data graph to manage the number of records held in the cache and user session length.")