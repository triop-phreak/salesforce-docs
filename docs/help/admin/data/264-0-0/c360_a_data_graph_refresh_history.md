---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4c938b8a61d9eff4c5a2855ff25416c2450a1950715c3edf47f272b9d33b184
title: Data Graph Refresh History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_graph_refresh_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_graph_refresh_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 326b34373f1bce66fc46803def62ad492f4b9a7ef0b1759f3316269217c69434
description: Use Refresh History to see a list of recent refresh events associated with a specific data graph. Refresh information varies based on the refresh schedule selected for the data graph. The refresh history tab includes the most recent refresh runs.
products:
  - Data 360
release: "264"
---
# Data Graph Refresh History

Use Refresh History to see a list of recent refresh events associated with a specific data graph. Refresh information varies based on the refresh schedule selected for the data graph. The refresh history tab includes the most recent refresh runs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

 
| Field Name | Description |
| --- | --- |
| Start Time | The start time of an hourly time window for aggregating record-level statistics, displayed in the time zone configured for your org. |
| End Time | The end time of an hourly time window for aggregating record-level statistics, displayed in the time zone configured for your org. |
| Run Status | The current status of the refresh activity. |
| Records Processed | The number of records that are refreshed in the data graph during the time window. |