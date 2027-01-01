---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2ee7fdd2a2ec72f8404d34117cad2be1aad90008daef273c4f619b16312a097
title: Turn On Billing in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_setup_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_setup_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29a2841e259975bc2b73883413462067a0853f0674194380f0b0769fe0d58022
description: Enable Billing to start using Billing features.
products:
  - Revenue Cloud
release: "264"
---
# Turn On Billing in Revenue Cloud

Enable Billing to start using Billing features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110628e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110628e77 ">To turn on Billing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110628e77 ">System Administrator profile with the Customize Application user
              permission</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important You can’t turn on Billing when Subscription Management is enabled in your org.

1. From Setup, in the Quick Find box, enter Billing, and then select **Billing Settings**.
2. Turn on Billing.

To avoid facing access issues after turning on Billing and before setting up Billing features, assign the Billing Admin and Billing Operations User permission sets to users with the System Administrator profile.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

After turning on Billing, order activation succeeds only if the Order records have values for the Bill to Contact, Billing Address, and Shipping Address fields. Order activation fails if any of these values are missing.

#### See Also

- [_Knowledge Article_: Disable Subscription Management to use Billing in Revenue Cloud](https://help.salesforce.com/s/articleView?id=005226540&type=1&language=en_US)
- [Select Context Definition and Mapping for Create Billing Schedules for Orders API](https://help.salesforce.com/s/articleView?id=ind.billing_standard_context_definitions.htm&release=264.0.0&type=5 "After you turn on Context Service, you can access the standard context definitions that are available with Billing.")
- [Select Default Billing Treatment, Tax Treatment, and Legal Entity](https://help.salesforce.com/s/articleView?id=ind.billing_setup_default_records.htm&release=264.0.0&type=5 "If there's no billing policy specified for order products, the default billing treatment defines how those order products are billed. The default tax treatment is used with all order products unless overriden on specific order products or tax policies. The default legal entity is used with quotes and orders to calculate taxes unless overriden for specific quotes and orders.")
- [Set Up Financial Accounting Features](https://help.salesforce.com/s/articleView?id=ind.billing_setup_financial_accounting_features.htm&release=264.0.0&type=5 "Make sure that every billing transaction is compliant with double-entry accounting principles by automatically generating dual transaction journals, each containing both a credit and a debit entry to maintain balanced records. Select a default Data Processing Engine definition that's run to close legal entity accounting periods when your Billing operations user initiates their closure. Set up Billing to show transaction amounts in both the transactional currency and your corporate currency.")