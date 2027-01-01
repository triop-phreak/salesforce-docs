---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f19ea28d107760984310a7c9870ec19ef30d4d04b4c46fdb90c9c9b7f32c043
title: Associate an Asset with Its Related Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_manage_asset_account_participants.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_manage_asset_account_participants.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5915b7e270eb79e6a35abf0d4bae8495426af97c48e77b127157e0a3565762d2
description: Create Asset Account Participant records to track all the accounts associated with an asset in the asset’s lifecycle. For example, an asset can be related with the supplier who supplied you the asset and the customer who bought the asset. An asset can have multiple account participants.
products:
  - Field Service
release: "264"
---
# Associate an Asset with Its Related Accounts

Create Asset Account Participant records to track all the accounts associated with an asset in the asset’s lifecycle. For example, an asset can be related with the supplier who supplied you the asset and the customer who bought the asset. An asset can have multiple account participants.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

The admin can add picklist values for the Stakeholder Role field on the Asset Account Participant object in Object Manager.

1. From the App Launcher, find and select **Asset Account Participants**.
2. Click **New**.
3. Enter a name for the participant.
4. Search for and select the account to be linked with the asset.
5. For Stakeholder Role, select the role of the account linked with the asset, such as financier, customer, or sales dealer.
6. Search for and select an asset.
7. Select **Active**.
8. Select a start date and end date for the association between the asset and the account.
9. For Usage Type, select **Field Service Lightning**.
10. Save your changes.