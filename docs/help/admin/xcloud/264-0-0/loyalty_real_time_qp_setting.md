---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 406e6d7af634283133a488889aec48dd0e8c0a725b98c4d842b582e9c75b491a
title: Enable Real-Time Update of Qualifying Points Balance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_real_time_qp_setting.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_real_time_qp_setting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59e3935ae115b347f633f9b67e310098e21e4cc3c4eed2cc8ace9af4b7fffe70
description: To update the qualifying points balance of members in real time, turn on the real-time balance update setting in your Salesforce org.
products:
  - Loyalty Management
release: "264"
---
# Enable Real-Time Update of Qualifying Points Balance

To update the qualifying points balance of members in real time, turn on the real-time balance update setting in your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61576e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61576e66 ">To enable real-time points balance update:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61576e66 "><a name="loyalty_real_time_qp_setting__ul_enm_4vt_5cc"><!-- --></a>
              <ul id="loyalty_real_time_qp_setting__ul_enm_4vt_5cc">
                <li>System Administrator</li>

                <li>Loyalty Management</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you enable the setting to update members' qualifying points balance in real time, run the Credit Qualifying Points to Members Data Processing Engine definition. This ensures that the members' points balance is updated for all the transactions processed until the current date.

Member points balance is updated in real time only for Accrual-type transaction journals. When you turn on this setting, you don't have to use the Credit Qualifying Points to Member Data Processing Engine definition in a flow to update points balance. When you make either a Credit-type points adjustment for members or for transaction journals, points are automatically credited to the associated members' points balance.

The setting checks the Next Reset Date field on the member’s related loyalty member currency before crediting points to the member for a qualifying currency. If the member’s next reset date is in the past, the setting resets the member’s points balance for the currency to zero and then credits points to the member.

1. From Setup, in the Quick Find box, enter Loyalty Management, and then select **Loyalty Management Settings**.
2. Turn on **Update qualifying point balance of loyalty program members in real time**.

After you enable this setting, create loyalty program processes or flows to process Transaction Journal records and use the Credit Points action to credit qualifying points in real time.