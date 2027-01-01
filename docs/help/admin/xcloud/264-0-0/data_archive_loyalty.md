---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b91e416d50901db75e92901673bb2b837972aa0666c1b7ef087042b60435053e
title: Data Archive for Loyalty Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_archive_loyalty.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_archive_loyalty.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a605d2178dd44eebdb987e64f5d2636cb86e517f8ace1c4e40447045861df3f6
description: Archiving lets you continue to store files in Salesforce without them being in a library or exposed in search results.
products:
  - Loyalty Management
release: "264"
---
# Data Archive for Loyalty Management

Archiving lets you continue to store files in Salesforce without them being in a library or exposed in search results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong>, <strong>Enterprise</strong>, <strong>Developer</strong>, and <strong>Unlimited Editions</strong></td></tr></tbody></table>

Before you start archiving members’ transaction journal and ledger records, ensure that the journal and ledger records that have a fixed type of expiration model aren’t archived. The reason for this action is that credited points expire according to the expiration date listed on the ledger.