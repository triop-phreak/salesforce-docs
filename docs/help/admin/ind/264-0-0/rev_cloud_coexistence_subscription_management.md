---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cf347de6790c5e8cfcf290cddcaa2e720cca6fa5ff818be49bf4159d43d04e9
title: Coexistence of Revenue Cloud with Subscription Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_cloud_coexistence_subscription_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_cloud_coexistence_subscription_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4034608b5dfefa92f2a9d7956de7b5a95f38ab1b4d4e5eed4ef4b3f56467b4ae
description: Revenue Cloud and Subscription Management can coexist in a Salesforce org that has both Revenue Cloud and Subscription Management provisioned.
products:
  - Revenue Cloud
release: "264"
---
# Coexistence of Revenue Cloud with Subscription Management

Revenue Cloud and Subscription Management can coexist in a Salesforce org that has both Revenue Cloud and Subscription Management provisioned.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129258e49">Enabled Features</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129258e52">Subscription Management Impact</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d129258e55"><span>Revenue Cloud</span> Impact</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Enabled Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d129258e49 ">Only Subscription Management is enabled.</td>

          <td data-label="Subscription Management Impact" class="slds-cell-wrap" style="vertical-align:top;" headers="d129258e52 ">Subscription Management users can create quotes, orders, and assets.</td>

          <td data-label="Revenue Cloud Impact" class="slds-cell-wrap" style="vertical-align:top;" headers="d129258e55 ">Not applicable</td>

        </tr>
        <tr class="">
          <td data-label="Enabled Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d129258e49 ">Both Subscription Management and <span>Revenue Cloud</span> are enabled. Billing in
            Revenue Cloud is disabled.</td>

          <td data-label="Subscription Management Impact" class="slds-cell-wrap" style="vertical-align:top;" headers="d129258e52 ">
            <ul>
              <li>Subscription Management users can’t create quotes, orders, and assets. They also
                can’t amend, renew, or cancel assets.</li>

              <li>Subscription Management users can create billing schedules and invoice from
                existing Subscription Management quotes and orders.</li>

              <li>If Salesforce Pricing is disabled, Subscription Management users can create
                quotes and orders, but pricing won't work.</li>

              <li>De-provisioning <span>Revenue Cloud</span> after it has been enabled does not
                impact Subscription Management.</li>

            </ul>
          </td>

          <td data-label="Revenue Cloud Impact" class="slds-cell-wrap" style="vertical-align:top;" headers="d129258e55 ">
            <ul>
              <li><span>Revenue Cloud</span> works as expected. See <a href="https://help.salesforce.com/s/articleView?id=ind.rev_cloud_coexistence_subscription_management.htm&amp;release=264.0.0&amp;type=5">Supported Revenue Cloud Features</a>.</li>

              <li><span>Revenue Cloud</span> takes precedence over Subscription Management.</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

## Supported Revenue Cloud Features

When coexisting with Subscription Management, Revenue Cloud users can:

- Create quotes, orders, and contracts.
- Activate orders to create corresponding assets.
- Amend, renew, or cancel orders, and create corresponding assets.

## Revenue Cloud Limitations

Here are the limitations for Revenue Cloud users when Revenue Cloud coexists with Subscription Management:

- You can’t turn on Billing in Revenue Cloud when Subscription Management is enabled in your org. To disable Subscription Management and enable Billing, contact Salesforce Support.
- If you turn on Billing in Revenue Cloud after disabling Subscription Management, you will not be able to use Subscription Management data in Billing.
- Revenue Cloud users can’t use existing Subscription Management quotes to generate orders and assets unless pricing fields are updated.
- Revenue Cloud users can’t update existing product bundles. To get this access, contact Salesforce Support.

#### See Also

- [Get Help for Salesforce Subscription Management](https://help.salesforce.com/s/articleView?id=sales.subscription_management.htm&language=en_US)
- [Get Started with Subscription Management API](https://developer.salesforce.com/docs/revenue/subscription-management/guide/introduction.html)
- [Subscription Management API](https://developer.salesforce.com/docs/revenue/subscription-management/references/intro?meta=Summary)
- [_Knowledge Article_: Disable Subscription Management to use Billing in Revenue Management](https://help.salesforce.com/s/articleView?id=005226540&type=1&language=en_US)