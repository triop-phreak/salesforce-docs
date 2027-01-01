---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa83dedb95c8542efd41b94237132fc5ae3e3142ec105915f6505100a4dc9d79
title: New Connect REST APIs in Channel Revenue Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_chrm_connect_api_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_chrm_connect_api_resources.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4e27a913bd233f332ff416d8feb2a98d6b962cce00da148521b2deeec5b5d60
description: Learn more about the new connect API resources available in Channel Revenue Management.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New Connect REST APIs in Channel Revenue Management

Learn more about the new connect API resources available in Channel Revenue Management.

## Rebate Management

Validate the setup, configuration, and applicable rules of a specific program rebate type

Make a POST request to the `/connect/rebates/rebate-configuration-check` resource.

New request body: Program Rebate Type Validation Input

New response body: Program Rebate Type Validation Response

## Stock Rotation

Automate stock rotation and inventory replacement

Make a POST request to the `/connect/stock-rotation-execution` resource.

New request body: Stock Rotation Execution Input

New response body: Stock Rotation Execution