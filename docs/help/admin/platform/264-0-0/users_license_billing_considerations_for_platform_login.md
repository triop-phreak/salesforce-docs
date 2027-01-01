---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3610a2ff9155d8c54e704880d752289c58d806929ef21bc0766ac93713b602e
title: Billing Considerations for Platform Login and Dev Credit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_license_billing_considerations_for_platform_login.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_license_billing_considerations_for_platform_login.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41950ccfaff3ad2b8760b893f5be415a676cfff8bd245c4bc555a4bd452357d6
description: Usage of certain Platform Login and Dev Credit features impacts credit consumption. To monitor your usage in these Platform Login and Dev Credit usage categories, access your org’s Digital Wallet. For more information on how usage is billed, refer to your contract or contact your account executive.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Billing Considerations for Platform Login and Dev Credit

Usage of certain Platform Login and Dev Credit features impacts credit consumption. To monitor your usage in these Platform Login and Dev Credit usage categories, access your org’s Digital Wallet. For more information on how usage is billed, refer to your contract or contact your account executive.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_tip.png)

Tip

This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org's usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&type=5&language=en_US).

## Platform Login and Dev Credits Usage

The number of credits consumed is based on the number of units of each usage type used multiplied by the multiplier listed on the rate card for the usage type.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17688e85">Usage Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17688e88">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d17688e85 ">Daily Unique Logins</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d17688e88 ">
              <p>Usage is calculated based on the sum of unique logins per day. </p>
              <p>To calculate daily unique logins, we count the number of unique users who log in at least
                one time per 24-hour period. Each user is counted as a single daily unique login, even if
                they log in many times during the day. </p>
              <p style="margin-bottom:0;">For example, one user who logs in 50 times in the same 24-hour period is counted as one
                unique login. However, if fifty users each log in one time each during the same 24-hour
                period, they’re counted as 50 unique logins.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Get Started with Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_get_started.htm&language=en_US)
- [Digital Wallet-Enabled Features, Products, and Rate Cards](https://help.salesforce.com/s/articleView?id=xcloud.wallet_enabled_products_rate_cards.htm&language=en_US)