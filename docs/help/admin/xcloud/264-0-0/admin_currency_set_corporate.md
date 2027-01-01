---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a990ed42d1b59d2ac618cc47cca94559b92052ddff285cc993b355d78a2ee94
title: Set Your Corporate Currency
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_currency_set_corporate.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_currency_set_corporate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ca6b1d30ac608b0b45950c0937afd188d51738c8e1bcda02654528da6f95a62
description: In multi-currency organizations, set or change your corporate currency to the currency in which your corporate headquarters reports revenue. All conversion rates are based on the corporate currency.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Set Your Corporate Currency

In multi-currency organizations, set or change your corporate currency to the currency in which your corporate headquarters reports revenue. All conversion rates are based on the corporate currency.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d129271e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129271e59 ">To view currencies:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129271e59 ">View Setup and Configuration</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129271e59 ">To change currencies:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129271e59 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

You can change the corporate currency to another currency supported by your organization. Conversion rates are defined relative to the corporate currency. This way you can keep conversion rates accurate when your company headquarters moves locations, or a country adopts a new currency.

When you change a corporate currency, all defined currency conversion rates in your Salesforce org automatically recalculate and update to the new corporate currency. Only the currency exchange rates are affected. For example, the currencies and amounts saved on records, and those shown in the running user’s currency in parentheses, aren’t affected by the change.

To set or change your corporate currency,

1. Search Setup for **Manage Currencies**.
2. On the Currency page, locate the Active Currencies section, then click **Change Corporate**.
3. Select a currency from the New Corporate Currency drop-down list.
4. Click **Save**.