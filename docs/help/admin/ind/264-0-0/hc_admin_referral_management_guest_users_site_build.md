---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 938ca1968f6ecb67fdf92ae0d768a43d13b61a656600c4292d996baf5f362064
title: Build a Guest Referral Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_guest_users_site_build.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_guest_users_site_build.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2f4d2892081aaa2dcb039eb520f7dc2cc215075a290a620be3c2990ee6e413b
description: Build an online space for guest users to submit referrals and control public access by using a guest user profile.
products:
  - Health
release: "264"
---
# Build a Guest Referral Site

Build an online space for guest users to submit referrals and control public access by using a guest user profile.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22845e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22845e66 ">To set up an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22845e66 ">
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

If you already have an Experience Cloud site for guest users, you can set it up to accept referrals. Use the same site settings, reCAPTCHA verification, and Create Referral OmniScript as for a new guest referral site.

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Click **New**, select the **Build Your Own (Aura)** template, and then click **Get Started**.
    
    The Aura template includes an Omniscript component you can drag to the canvas and configure. The Build Your Own (LWR) template doesn’t include this component.
3. Enter the name of the site and the URL.
    
    Copy or make a note of the URL. You need it later when you sign up for reCAPTCHA.
4. Click **Create**.
5. From Workspaces, click **Builder** to open the Experience Builder.
6. Select Settings to open the General Settings.
    1. Enable Public Access so that guest users can interact with the site without logging in. A Guest Referral Site guest user profile and guest user are created. You can see the new profile in the General Settings.
    2. Click the Guest Referral Profile to configure the guest user profile. The profile details page opens in your org.
    3. In Record Type Settings, next to Accounts, click **Edit**.
    4. Move Person Account from the Available Record Types list to the Selected Record Types list.
    5. For Default Record Type, select **Person Account**.
    6. Click **Save**.
    7. Click **Edit**.
    8. In Standard Object Permissions, next to **Accounts**, select **Read** and **Create**.
    9. Next to **Code Sets**, select **Read**.
    10. Click **Save**.
7. Go back to the Settings in Builder, and select the Security & Privacy settings.
    1. For Clickjack Protection Level, select **Allow framing by the same origin only** if it is not already selected.
    2. For Security Level, select **Relaxed CSP: Permit Access to Inline Scripts and Allowed Hosts**, and then click **Allow** at the prompt.
    3. To add Google as a trusted site, click **\+ Add Trusted Site**. For Name, enter Google. For URL, enter https://www.google.com. Make sure **Active** is selected, and then click **Add Site**.
    4. To add gstatic as a trusted site, click **\+ Add Trusted Site**. For Name, enter gstatic. For URL, enter https://www.gstatic.com. Make sure **Active** is selected, and then click **Add Site**.
8. Go back to Workspaces and open the Administration workspace, and then from the Settings page, click **Activate** and click **OK**.

#### See Also

- [_Salesforce Help_: Experience Builder Settings](https://help.salesforce.com/s/articleView?id=experience.community_builder_general_settings.htm&type=5&language=en_US)
- [_Salesforce Help_: Activate Your Site](https://help.salesforce.com/s/articleView?id=experience.networks_publish.htm&type=5&language=en_US)
- [_Salesforce Help_: Add Markup to the Page <head> to Customize Your Experience Builder Site](https://help.salesforce.com/s/articleView?id=experience.community_builder_page_head.htm&type=5&language=en_US)