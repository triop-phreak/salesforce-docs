---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fe9043cb88ab1ed65a6023e891ac34ddb210f2b40cdcbd5d4509dd168544510
title: Override the Standard Buttons in Asset Object (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_override_asset_buttons.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_override_asset_buttons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23086c08d206876e72a1f4153d61a88305a2033007bff845876ab9329e5a23db
description: You can manually enhance the Asset object by adding picklist values to the Asset Status picklist.
products:
  - Consumer Goods
release: "264"
---
# Override the Standard Buttons in Asset Object (Enhanced Model)

You can manually enhance the Asset object by adding picklist values to the Asset Status picklist.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

1. From Setup, go to Object Manager, and then find and select **Asset**.
2. Click **Buttons, Links and Actions**.
3. For the New button, click **Edit**.
4. Under Salesforce Classic Override, select **Visualforce Page**, and then select **select the visualforce page as CreateEditAsset \[cgcloud\_\_CreateEditAsset\]**.
5. Ensure Skip record type selection isn’t selected.
6. Save your changes.
7. Repeat steps 3—6 for the Edit button.