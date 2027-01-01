---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8ed75e6b11844783c263cce442076d8d4ae2781e13dcba97e56468232681601
title: Configure Referral Program Preferences for B2C Commerce Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_commerce_cloud_set_loyalty_preferences.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_commerce_cloud_set_loyalty_preferences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75bf706bcfea1ed765af588c3702b320231b034d80bc8ea207bc6a7b3cf1b2a9
description: After connecting your B2C Commerce site with the provided org and adding the cartridge, configure the referral program preferences on the site.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Configure Referral Program Preferences for B2C Commerce Site

After connecting your B2C Commerce site with the provided org and adding the cartridge, configure the referral program preferences on the site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5067e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5067e72 ">To update site preferences:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5067e72 ">Business Manager</td>

          </tr>
        </tbody>
      </table>

1. Click **Merchant Tools** | **Site Preferences** | **Custom Preferences**.
2. Click **B2C Referral Marketing Configuration Settings**.
3. Select the instance where you want to update the referral program preferences.
4. Complete these fields:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5067e142">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5067e145">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5067e142 ">Is b2c-crm-sync Installed?</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5067e145 ">
                  <p>Indicate whether b2c-crm-sync is installed.</p>
                  <p style="margin-bottom:0;">The integration works without any
                    customization when b2c-crm-sync isn’t installed. If you have b2c-crm-sync installed,
                    customize the package for advocate enrollments.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5067e142 ">Referral Program Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5067e145 ">Enter the name of the referral program associated with the referral promotion that
                  you want to run on your site.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5067e142 ">Referral Promotion Code</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5067e145 ">Enter the unique code of the referral promotion that you want to run on your
                  site.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5067e142 ">Voucher Limit During Checkout</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5067e145 ">Enter the maximum number of vouchers that customers can redeem during
                  checkout.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5067e142 ">Voucher Redemption Method ID</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5067e145 ">The ID of the method that customers can use to redeem vouchers issued by the
                  referral promotion during checkout. The default value is REFERRAL_VOUCHERS.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5067e142 ">Referral Promotion Payment Methods</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5067e145 ">The list of payment methods that customers can use for payment during checkout in
                  Salesforce B2C Commerce. The default value is REFERRAL_VOUCHERS.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d5067e142 ">Other Payment Methods</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5067e145 ">The list of payment methods that aren’t tied to the referral promotion in Salesforce
                  B2C Commerce and customers can use them during checkout. The default values are:
                  CREDIT_CARD and PayPal.</td>

              </tr>
            </tbody>
          </table>
5. Save your changes.

After configuring your referral program preferences, you can update the referral program-specific branding on your site. You can customize the labels of your site's pages.