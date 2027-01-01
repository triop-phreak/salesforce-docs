---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c2e6c337815280c2bb1e115241b4a07375723f5f8b0c08c4eb401351a05a436
title: Close a Promotion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_close_tactic_promotion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_close_tactic_promotion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa912c1f1bfb9219aac2142da0d21e1ea18b5c28a1a3b42dd5e6befa89adb3cf
description: Manually close promotions when no further changes, claims, or actuals are expected.
products:
  - Consumer Goods
release: "264"
---
# Close a Promotion

Manually close promotions when no further changes, claims, or actuals are expected.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46345e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46345e66 ">To close a promotion</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46345e66 ">CGCloud KAM</td>

          </tr>
        </tbody>
      </table>

The promotion closure process is initiated when a promotion is deemed complete, meaning no further changes, claims, or actuals are expected. Promotions can also be closed automatically by enabling the auto close option in the promotion template.

1. From the App Launcher, find and select **Advanced Promotions**.
2. Select a promotion
    
    You can close a promotion if it is in the Committed phase and not being edited.
3. Click the **Close Promotion** button.
    
    This action closes all open tactics within the promotion. A closed promotion cannot be edited, and no new tactics or attachments can be added.