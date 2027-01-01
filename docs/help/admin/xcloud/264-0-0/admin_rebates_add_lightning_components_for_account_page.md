---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa3984a2e06869814a8f77f51cfbd967b90bdccd0ebca43e9fc0b6a3c90bbac6
title: Add the Program Rebate Types Panel to Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_add_lightning_components_for_account_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_add_lightning_components_for_account_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d1facba12689154f1beec8bce8d9d0bf5009a29057d9e181a71462fd7c4b7ea
description: Add the Program Rebate Types Panel Lightning component to an account record page so that your account managers can view the applicable rebate types for an account. They can also view the rebates and incentives attainment for an account.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Add the Program Rebate Types Panel to Accounts

Add the Program Rebate Types Panel Lightning component to an account record page so that your account managers can view the applicable rebate types for an account. They can also view the rebates and incentives attainment for an account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

Enable account managers to view attainment snapshots by adding the component to the Account record page.

1. From **Setup**, open the **Account** record page in the **Lightning App Builder**.
2. Drag the **Program Rebate Types Panel** component to a section where you want the component to appear on the page.
3. In the properties pane, select **Show applied rebate types**.
4. Deselect **Show eligible rebate types** because this tab is intended for transactional context rather than account snapshots.
5. Click **Save**, and then click **Activate**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note You can also add this component to Experience Cloud sites to share these visualizations directly with partner users.