---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da6449e909e2decbbe69bbf796db5726ff05a756f06fcf4467b92f90b9ec13dc
title: Monitor Data Subject Access Requests in the Portability Log
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_monitor_ds_access_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_monitor_ds_access_requests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 132d8e16e6d614ecccb747e2e4ae40c9cf6ecb4098bcf47afedeaa37040c72f3
description: After you run a portability policy to address a data subject access request, monitor the status and results of your request.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Monitor Data Subject Access Requests in the Portability Log

After you run a portability policy to address a data subject access request, monitor the status and results of your request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Privacy Center license.</td></tr></tbody></table>

From Setup, in the Quick Find box, enter Portability Log, and then select **Portability Log**.

The Portability Log includes details about the data subject access request, including the data subject’s contact record, the user who processed the request, the portability policy used to process the request, and the time that the request finished processing. You can add to or edit the columns in the Portability Log table.

To view the compiled PII after the request completes, or to view error information if the job was unsuccessful, click the link under File URL. The results of the job download in a JSON file.

The job results are available for 60 days. After 60 days, the file is deleted from Privacy Center. You receive a reminder that the link is about to expire seven days before the expiration date.