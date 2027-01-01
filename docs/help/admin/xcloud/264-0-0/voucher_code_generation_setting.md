---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 068749b0036520d82c469c2f8e7221d1f55437668d2fa3640848edb5a27cfce1
title: Enable Automatic Generation of Voucher Codes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/voucher_code_generation_setting.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.voucher_code_generation_setting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0c53e034f9363fe8bac97f950eadc463c149c61fefe27d886a73cf0688c0dd2
description: Automate the process of generating unique codes for vouchers that are issued to members.
products:
  - Loyalty Management
release: "264"
---
# Enable Automatic Generation of Voucher Codes

Automate the process of generating unique codes for vouchers that are issued to members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20673e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20673e66 ">To enable automatic generation of voucher codes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20673e66 "><a name="voucher_code_generation_setting__ul_fcg_dns_5cc"><!-- --></a>
              <ul id="voucher_code_generation_setting__ul_fcg_dns_5cc">
                <li>System Administrator</li>

                <li>Loyalty Management</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

An automatically generated voucher code consists of a prefix, a suffix, and alphanumeric characters in between the prefix and the suffix. After the admin turns on the setting to generate voucher codes, loyalty program managers can specify the prefix, the suffix, and the length of the alphanumeric characters in Voucher Definition records. The codes of issued vouchers consist of the prefix, the suffix, and alphanumeric characters that make the specified length in between the prefix and the suffix.

The code that you specify when issuing a voucher overwrites the voucher code that’s automatically generated.

1. From Setup, in the Quick Find box, enter Loyalty Management, and then select **Loyalty Management Settings**.
2. Turn on **Generate Codes for Vouchers**.

If you decide to turn off the setting to automatically generate voucher codes, ensure that you update the processes that issue vouchers to manually generate voucher codes. For example, if you have a loyalty program process rule that issues vouchers, update the Issue Voucher action to generate unique voucher codes by using a formula.