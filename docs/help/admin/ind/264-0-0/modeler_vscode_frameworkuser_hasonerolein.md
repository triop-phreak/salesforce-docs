---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7641067973de5ce7f9edc0693d75ab0b7878cd71e47609de9b6326c6072ff6d
title: hasOneRoleIn(roles)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkuser_hasonerolein.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkuser_hasonerolein.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7893d2c3b8a95f8c6caef4a4b1ecdad5a88bc309561b0b58f8fcb98b13000d0a
description: This function accepts either comma-separated strings or an array of strings. It returns true if you assign at least one role to the user.
products:
  - Consumer Goods
release: "264"
---
# hasOneRoleIn(roles)

This function accepts either comma-separated strings or an array of strings. It returns true if you assign at least one role to the user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

The allowed formats for the input parameter role are:

- comma-separated string: "role1, role2, role3, ..., rolen"
- array of strings: \["role1", "role2", "role3", ..., "rolen"\]
- a valid role object: {"role1": true, "role2": true, "role3": true ...., "rolen": true}