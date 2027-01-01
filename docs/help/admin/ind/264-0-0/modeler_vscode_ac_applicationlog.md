---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e0fb4ee7535c8e7f5eae7f15591f5bf973271468861536d3a9e9979a2221853
title: Application Log Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ac_applicationlog.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_applicationlog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3bb93f181b9bf7bc7dabd0a8caa45ec824c25e9d1d929318e5e582c2cac4813
description: You can analyze an issue specific to a device by viewing the log files from the Consumer Goods Cloud offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# Application Log Files

You can analyze an issue specific to a device by viewing the log files from the Consumer Goods Cloud offline mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

When the server requests log files from a device, the Consumer Goods Cloud mobile framework packages the contents of the log files into a single .zip file. The newly created .zip file is then transferred to the database from where you can download, unzip, and read the log files.