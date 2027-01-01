---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8cd24bdad6818c90a5fd090a5abaaebb0178043a66f127ac0e5c78c78db9ac5
title: Get Your Org Ready to Use Guest Referrals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_guest_users_org_ready.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_guest_users_org_ready.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bcb50ebba37a1bf41a006cd8355300912390d15edcb97ae9219d69ce34c1078
description: Assign permissions and enable features required for guest referrals.
products:
  - Health
release: "264"
---
# Get Your Org Ready to Use Guest Referrals

Assign permissions and enable features required for guest referrals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37835e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37835e66 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37835e66 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37835e66 ">To enable digital experiences: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37835e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Confirm that person accounts are enabled in your org and that the Omnistudio managed package is installed.
    1. From Setup, search for and then select **Person Accounts**. Verify person accounts are enabled.
    2. From Setup, search for and then select **Installed Packages**. Verify the Omnistudio managed package is installed.
2. Assign the required permissions to users.
    
    Users need different permissions depending on the jobs they do.
    
    1. Assign the Customize Application permission to users who edit web forms.
    2. Assign the Omnistudio Admin permission set to users who edit Omniscripts.
    3. Assign the Create and Set Up Experiences and View Setup and Configuration permissions to users who set up an Experience Cloud site.
3. Create a permission set for guest users on your Experience Cloud site.
    1. From Setup, in the Quick Find box, search for and then select **Permission Sets**. Click **New**.
    2. For Label, enter Guest Referral Permission Set.
    3. For License, select Omnistudio.
    4. Click **Save**.
    5. In your new permission set, click **System Permissions**, and then click **Edit**.
    6. Select **Enables admin/developer to create new OS/DR/VIP instances**, and then click **Save** twice.
    7. Click **Permission Set Overview**, click **Object Settings**, click **Omni Processes**, and then click **Edit**.
    8. For Object Permissions, enable **Read**.
    9. For Field Permissions, to enable Read access for all the fields, select **Read** in the column heading, and then click **Save**.
    10. Edit object settings for **Omni Process Compilations**. For Object Permissions, enable **Read**. For Field Permissions, to enable Read access for all the fields, select **Read** in the column heading, and then click **Save**.
4. Enable the settings and features required to create an Experience Cloud site for guest referrals.
    1. If you haven’t already done so, enable digital experiences. From Setup, in the Quick Find box, enter Digital Experiences, and then select **Settings**. Select **Enable Digital Experiences**, and then save your changes. If the Enable Digital Experiences checkbox doesn’t appear, it’s already enabled.
    2. On the Digital Experiences Settings page, if it's not already selected, select **Hide badges from guest users in Experience Builder sites**.
    3. Save your changes.
    4. From Setup, in the Quick Find box, search for and then select **Sites**.
    5. Select the checkbox and click **Register My SalesforceSite Domain** if you haven't done this previously.
    6. Select **Allow using standard external profiles for self-registration, user creation, and login**.
    7. Save your changes.
5. Add Google as a trusted URL.
    1. From Setup, in the Quick Find box, search for and then select **Trusted URLs**.
    2. Click **New Trusted URL**.
    3. For API Name, enter Google. For URL, enter https://www.google.com.
    4. Under CSP Directives, select all the checkboxes.
    5. Click **Save**.
6. Enable required Referral Management settings.
    1. From Setup, in the Quick Find box, search for and then select **Referral Management Settings**.
    2. Enable **Require reCAPTCHA Verification**. This feature reduces misuse of your guest referral site.
    3. Click **Assign Owner**, and then select the record owner for referral records created by guest users on an Experience Site.
7. From the Referrall Management Settings page, follow the guided setup steps to set up your Experience Cloud site, set up reCAPTCHA, and install and configure the Create Referral Omniscript to meet your requirements.