---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5edad29fc711d588c390633aa3592a01c47dd6cd23ddbff6721241fd92cb56e9
title: Enable Copying Manual Inputs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_enable_duplicating_manual_inputs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_enable_duplicating_manual_inputs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2571b54e70e9b14a713ca88b4d03f2bbb564ca1091c2310201835667c7531ccc
description: Select Copy Manual Input on a tactic template so manual inputs, which aren't copied by default, are included when tactics that use the template are duplicated.
products:
  - Consumer Goods
release: "264"
---
# Enable Copying Manual Inputs

Select Copy Manual Input on a tactic template so manual inputs, which aren't copied by default, are included when tactics that use the template are duplicated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55277e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55277e66 ">To enable copying manual inputs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55277e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note You can add up to 1000 manual inputs for a tactic.

By default, when a tactic is duplicated, all attributes of the tactic, except the manual inputs, are copied to the new tactic.

You can configure a tactic template so that when the tactics that use the template are duplicated, the manual inputs for the tactic are copied to the new tactic.

1. From the App Launcher, find and select **Tactic Templates**.
2. Select the tactic template that you want to enable duplicating manual inputs for.
3. Select **Copy Manual Input**.
    
    If you don’t see the field, add the field to the Tactic Template page layout.
4. Save your changes.