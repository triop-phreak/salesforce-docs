---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e27286f5bb31312a3c382f04ea0ebf4c1333a410bd468e43f331f45e2b2e722
title: Configure Guest User Access for Your Guest Referral Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_guest_users_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_guest_users_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a19cc57eefe02bbadb491730b51ce9de862dd68e90298b4302e793d0d0b2e792
description: Assign permissions and enable features required for guest users on your guest referral Experience Cloud site.
products:
  - Health
release: "264"
---
# Configure Guest User Access for Your Guest Referral Site

Assign permissions and enable features required for guest users on your guest referral Experience Cloud site.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d176101e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d176101e66 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d176101e66 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d176101e66 ">To create sharing rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d176101e66 ">Manage Sharing</td>

          </tr>
        </tbody>
      </table>

1. Assign the Guest Referral permission set to the Guest Referral profile user. If you haven’t already created this permission set, see [Get Your Org Ready to Use Guest Referrals](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_guest_users_org_ready.htm&release=264.0.0&type=5 "Assign permissions and enable features required for guest referrals.").
    1. From Setup, on the All Sites page, click **Builder** next to your site.
    2. From the General Settings page, open the guest user profile. The profile details page opens in your org.
    3. Click **View Users**, and then select the guest user record.
    4. In Permission Set Assignments, click **Edit Assignments**.
    5. Move the Guest Referral permission set from the Available to the Enabled Permission Sets list, and then save your changes.
2. Create sharing rules for guest users on the guest referral site.
    1. From Setup, in the Quick Find box, search for and then select **Sharing Settings**.
    2. For Manage sharing settings for, select **Code Sets**. In the Sharing Rules section, click **New**. Create a sharing rule to grant the Guest Referral site guest user Read Only access to active code set records. For the Criteria field, operator, and value, enter Active equals True.
    3. For Manage sharing settings for, select **Omni Processes**. In the Sharing Rules section, click **New**. Create a sharing rule to grant the Guest Referral site guest user Read Only access to active Omni process records. For the Criteria field, operator, and value, enter Active equals True.
3. Allow guest users to upload files on the guest referral site.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)
    
    Tip You can restrict the size and types of files that your members can upload. See [Limit Files in Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_enable_file_limits.htm&type=5&language=en_US).
    
    1. From Setup, in the Quick Find box, enter Salesforce Files, and then select **General Settings**.
    2. Click **Edit**.
    3. Select **Allow site guest users to upload files**.
    4. Click **Save**.