---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2bf7411675140c98902f0e7f7868524972c408139877511cffeb3ba1e4c1ba3
title: Use Cases for Incremental Load Mode
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_load_mode_increment_use_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_load_mode_increment_use_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b5484af6c70fc46b3b2f1b35ccac5d4a3c85d2a72349c1167dc3ed96e4ae0c1
description: Refer to the these use cases when using incremental load mode.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Use Cases for Incremental Load Mode

Refer to the these use cases when using incremental load mode.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">Use Case 1</td><td class="slds-cell-wrap">You’re limited on the number of reports that you can build for a campaign. For example, you can generate only one campaign per report, so you can’t build a report that contains all your active campaigns. Rather than build a separate data stream for each campaign, use Incremental load mode and schedule multiple reports to be delivered to the same data stream.</td></tr><tr class=""><td class="slds-cell-wrap">Use Case 2</td><td class="slds-cell-wrap">You want to do a one-time upload of a large file. You could push the file to the data stream’s FTP or you could split the file to upload 40 MB at a time.</td></tr><tr class=""><td class="slds-cell-wrap">Use Case 3</td><td class="slds-cell-wrap">With site-served data, you might receive separate data templates from each publisher. You could aggregate all the data manually into one data file and upload with the Replace based on Date option, or you could upload each publisher file individually with Incremental load mode.</td></tr></tbody></table>