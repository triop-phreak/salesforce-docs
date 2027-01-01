---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76d6f434006a3e481db555304034bc798c72b40f528ecc586051942ebb2c17b0
title: hasAllRolesIn(roles)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkuser_hasallrolesin.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkuser_hasallrolesin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0871e9091be693ebb3cb86d7c49c1e030674ba09bf64c897c16cb860d65688e
description: This function accepts either comma-separated strings or an array of strings. It returns true if you assign all the roles to the user.
products:
  - Consumer Goods
release: "264"
---
# hasAllRolesIn(roles)

This function accepts either comma-separated strings or an array of strings. It returns true if you assign all the roles to the user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

These formats are allowed for input parameter roles:

- comma-separated string: "role1, role2, role3, ..., rolen"
- array of strings: \["role1", "role2", "role3", ..., "rolen"\]
- a valid role object: {"role1": true, "role2": true, "role3": true ...., "rolen": true}