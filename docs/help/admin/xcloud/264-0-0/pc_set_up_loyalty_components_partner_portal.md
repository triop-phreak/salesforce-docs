---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c3f8b69c572d6421305108b9f7b97715ff37d7225ad133d5c4140b904215b5e
title: Set Up Loyalty Management Components in Your Partner Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_set_up_loyalty_components_partner_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_set_up_loyalty_components_partner_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ace4ba43a18ab01f2ff1b492749769f1aed0d52fec6c6beadc09469fb37b31d3
description: Add loyalty program pages and components so that partners can review their status, points, benefits, accrual activities, and transaction journals.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Set Up Loyalty Management Components in Your Partner Portal

Add loyalty program pages and components so that partners can review their status, points, benefits, accrual activities, and transaction journals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Partner Ecosystem Management - Members or Partner Ecosystem Management - Login</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d7466e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7466e69 ">To view the Loyalty Details </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7466e69 ">View Loyalty Details</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7466e69 ">To configure loyalty programs and program members</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7466e69 ">PartnerCloudPartnerUserPsg</td>

          </tr>
        </tbody>
      </table>

Configure the loyalty program, currencies, tier groups, benefits, and accrual activities. Identify the partner account that participates in the program.

Loyalty Management components require the context of a loyalty program record. Add the components only to the loyalty program record detail page.

1. Open your partner portal in Experience Builder.
2. Add Loyalty Programs to the portal navigation.
    1. Open the multi-level navigation menu configuration.
    2. Add a menu item named **Loyalty Programs**.
    3. Link the menu item to the **Loyalty Programs** object.
3. Create an object page for loyalty program records, and use the loyalty program record detail page as the target of the **Loyalty Programs** navigation item.
4. From the **Loyalty Management** section of the component palette, add the components that show the partner's program status, points, benefits, accrual activities, and transaction journals to the loyalty program record detail page.
5. Save and publish the portal changes.
6. Add the partner account as a member of the loyalty program.
7. Assign partner users either the **View Loyalty Details** permission set or the **Partner CloudPartnerUserPsg** permission set group.
    
    Also give partner users object access to loyalty program records and related data, including Product, Journal Type, and Journal SubType records.
8. Configure sharing for the loyalty benefits and activities that the components retrieve.
    
    Select sharing settings that meet your company's data-access requirements. For example, Public Read Only organization-wide defaults provide read access when the users also have the required object access.
9. Log in as a partner user and verify the **Loyalty Programs** navigation item, loyalty program record page, and loyalty data.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-partner_cloud-264-0-0-production-enus/54b25c0e-6536-4ff0-aadd-b2ecaa96092f/images/icon_example.png)

Example

A vendor awards partners redeemable points for closing opportunities. On the loyalty program record page, a partner reviews its point balance, current tier, tier benefits, and eligible accrual activities.

If expected benefits or activities don't appear, verify the partner account's program membership, the partner user's permissions, and record sharing. For more information, see [Loyalty Management](https://help.salesforce.com/s/articleView?id=xcloud.loyaltyoverview.htm&type=5&language=en_US).