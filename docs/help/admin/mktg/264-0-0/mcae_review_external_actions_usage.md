---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 836f13a61ce29f6139b29857beb458a1dab99131d69ef998431f5cb93fe22aee
title: Review External Actions Usage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_review_external_actions_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_review_external_actions_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c1a9a8217e2b31190d9ed6520e18344d1debb448ab3d9396c01e5687933f1d1
description: Third-party app extensions use the Account Engagement API for External Actions for your Account Engagement automations. All accounts have a database limit of 100,000 third-party app extension calls per day, starting at 12:00 AM to 11:59 PM, based on your business unit time zone. You can review your external usage to ensure that you don’t exceed your database limit.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Review External Actions Usage

Third-party app extensions use the Account Engagement API for External Actions for your Account Engagement automations. All accounts have a database limit of 100,000 third-party app extension calls per day, starting at 12:00 AM to 11:59 PM, based on your business unit time zone. You can review your external usage to ensure that you don’t exceed your database limit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>all Account Engagement editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62722e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62722e62 ">To access the External Action Errors table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62722e62 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Go to your account settings, and click the **Usage and Limits** tab.
2. Under the Feature column, look for Daily External Action Calls.