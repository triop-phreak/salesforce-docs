---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 591990b0ad6b97c064c7a700d4924b531b7d07fdd5e83b3944c6142f54b140cd
title: Create Billing Arrangements and Billing Arrangement Lines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_billing_arrangement_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_billing_arrangement_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a48d1c5f631ace472aa5cbeee2d140f9f60d5702068c5638ffd64d8d07096a76
description: Billing arrangements define how a transaction’s billable amount is invoiced to the relevant billing accounts.
products:
  - Revenue Cloud
release: "264"
---
# Create Billing Arrangements and Billing Arrangement Lines

Billing arrangements define how a transaction’s billable amount is invoiced to the relevant billing accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d165179e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d165179e73 ">To create billing arrangements:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d165179e73 ">
              <p>Billing Admin permission set</p>
              <p> OR </p>
              <p style="margin-bottom:0;">Billing Operations User permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

Starting Spring ’26, the Billing Arrangement Lines related list is enabled by default. For the Salesforce orgs created in or upgraded to Spring ’26, your Billing admin must perform a one-time task of [adding the Billing Arrangement Lines related list](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_add_related_list.htm&language=en_US) to the Billing Arrangement page layout.

1. From the App Launcher, find and select **Billing Arrangements**.
2. Create a billing arrangement.
    1. Click **New**.
    2. Enter a name for the billing arrangement.
    3. Select **Draft** as the status.
    4. Save your changes.
3. Create billing arrangement lines for the billing arrangement.
    
    1. In the Related tab of the billing arrangement, click **New**.
    2. Select an account or create one.
    3. Select a billing account or create one.
    4. Enter a percentage of the billing amount to assign to the billing account.
    5. If required, select **Remainder** to indicate whether to bill the remainder percentage to the billing account.
    6. Save your changes.
    
    You can set the billing arrangement as Active.

Alternatively, you can [configure billing arrangements on the billing schedule groups](https://help.salesforce.com/s/articleView?id=ind.billing_setup_billing_arrangements.htm&release=264.0.0&type=5 "Route invoices with the appropriate allocated charges to the correct billing accounts by configuring billing arrangements on billing schedule groups.") by using the Billing Arrangements tab.