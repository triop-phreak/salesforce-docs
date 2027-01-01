---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89aa3937473586119bfcb81c914be7c625089a577c1e26890e6fa114638c47cf
title: Workspace Settings in the Media Transparency Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_mtc_workspace_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_mtc_workspace_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b64c10e8924ad2d885f695ac34718453713ce56dcba5c69d505722bb4be52c66
description: Learn about the workspace settings in the Media Transparency Center.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Workspace Settings in the Media Transparency Center

Learn about the workspace settings in the Media Transparency Center.

To access the Media Transparency Center Settings:

1. Open Marketing Cloud Intelligence and access your account settings by clicking the **Account** dropdown menu.
2. Select the account for which you want to adjust the MTC settings.
3. Click **Workspaces** and then select the specific Workspace.
4. In the left pane, under the workspace settings menu click **Cost Center**.
    
    As with other Workspace settings, MTC settings can also be pushed or imported across Workspaces in the same account.
5. In the MTC settings you can set **Custom Cost Types** and **Custom Target Types**.
    
    If you create Custom Cost Types, their display names must be different than the System Cost Type names. The system always uses the system calculations (the predefined measurements per cost type) rather than the selected measurements in the Custom Cost Type fields.
6. In the Measurement column select the Measurement you want to calculate your cost according to. For example, if you chose **Video Completes**, the Cost/Target type should be **Cost Per Video Completes**.
7. Under **Margin Adjustment**, you can choose what happens when you edit yesterday's margin by selecting:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Never change IO’s default margin</strong></td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Always change IO’s default margin</strong></td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Ask me when that happens</strong></td></tr></tbody></table>