---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7d624ba9f903a3ab7b0aa74950bfdc90656e1f42cd1f1c3b33919a5473ccfac
title: Create Asset Entitlement Records Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ca_aeo_set_up_the_create_asset_entitlement_subflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_set_up_the_create_asset_entitlement_subflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26372a3398da2907a1f650752f5708dcaa753309f1d598a7aab3b03b1ee486c7
description: The Create Asset Entitlement Records flow creates Entitlement records for a given asset for an Asset Registration Event. It attempts to create two entitlement records for each event, one of the type Web Support and one of the type Phone Support, both using the same Entitlement Name passed in from the Create Records for Asset Registration flow.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Asset Entitlement Records Flow

The Create Asset Entitlement Records flow creates Entitlement records for a given asset for an Asset Registration Event. It attempts to create two entitlement records for each event, one of the type Web Support and one of the type Phone Support, both using the same Entitlement Name passed in from the Create Records for Asset Registration flow.

Flow Inputs and Outputs

  
| Variable | Direction | Description |
| --- | --- | --- |
| Asset ID | Input | The ID of the asset record. |
| Account ID | Input | The ID of the account linked to the asset. |
| Entitlement Name | Input | The name for both the entitlement records to be created. |
| Create Records | Output | The names of records successfully created. |
| Failed Records | Output | The names of records that failed to be created. |
| Entitlement Failure Reason | Output | The error message when record creation fails, either due to missing fields or due to presence of duplicate records. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-connected_assets-264-0-0-production-enus/cce7f858-3c95-414b-b30a-1a2b1cce011f/images/icon_note.png)

Note Every invocation of this subflow tries to create both a Web Support and a Phone Support entitlement for the same asset using the same Entitlement Name. Both use the same name and asset, but have different Type values.