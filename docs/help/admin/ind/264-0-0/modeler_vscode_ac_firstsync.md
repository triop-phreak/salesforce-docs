---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eae7f1de7f88e8f390926c89cf34894d1665f5a26d3e515dab6e772e0e231961
title: First Sync of the Day
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ac_firstsync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_firstsync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eaac2b168be36cb55e85697e0e53014fa47231ceb60d578d14cb9776e79c488e
description: Consumer Goods Cloud Mobile App Framework supports the cleanup of unwanted data that gets stored on a device.
products:
  - Consumer Goods
release: "264"
---
# First Sync of the Day

Consumer Goods Cloud Mobile App Framework supports the cleanup of unwanted data that gets stored on a device.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The cleanup is triggered as part of the data synchronization process. When you tap the sync button on a device, you’re given two sync options: Sync and First-Sync-of-the Day. Sync is performed on demand while the user is out in the field. This process is faster as cleanup isn’t performed. First Sync of the Day can be executed after a day as large volumes of data is synchronized and a cleanup is performed.