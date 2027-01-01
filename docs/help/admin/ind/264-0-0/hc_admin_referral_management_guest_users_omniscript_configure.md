---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb3d258e53bdfbf93a117251f43050adf5aa0f4ff78b7b4f97d582881ed495b4
title: Customize the Create Referral Omniscript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_guest_users_omniscript_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_guest_users_omniscript_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6804af0f569c7f6c4b7d5f6cd773504a01d5ca938a92ec420b72c96d88bad46
description: Create your own version of the sample Create Referral Omniscript and customize it to guide guest users through creating a referral and uploading related documents on an Experience Cloud site.
products:
  - Health
release: "264"
---
# Customize the Create Referral Omniscript

Create your own version of the sample Create Referral Omniscript and customize it to guide guest users through creating a referral and uploading related documents on an Experience Cloud site.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79377e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79377e66 ">To edit Omniscripts and manage Omnistudio Settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79377e66 ">OmniStudio Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. If you haven’t already done so, install Omnistudio. See [Omnistudio for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_omnistudio.htm&release=264.0.0&type=5 "Use Omnistudio to create guided interactions and other rich user experiences without code. You can even create applications and workflows using data from Health Cloud and from external sources.").
2. From Setup, in the Quick Find box, enter Omnistudio Settings, and then select **OmniStudio Settings**.
    1. Make sure that **OmniStudio MetaData** is enabled.
    2. Make sure that **Managed Package Runtime** is disabled.
3. From the App Launcher, open the OmniStudio app, and then select **OmniScripts** from the app menu.
4. Search for HealthCloudReferral/CreateReferral and open the Create Referral Omniscript.
5. Click **New Version** to create a new version of the Omniscript. If you want to use a different type, subtype, and name, after you click **New Version**, click **Edit**.
6. Configure the Omniscript.
    1. Click the InitializeValues set values element. In the Properties panel, click **captchaSiteKey**. For Value, paste the reCAPTCHA site key value that you received from Google. Click **Save**.
    2. Click **captchaKeyPairName**. For Value, paste the nickname of the reCAPTCHA API key pair that you registered on the Salesforce platform. Click **Save**.
    3. Click the ReferralForm step and review the web form used to capture referral details from guest users. You can also click **Preview** to view the form. You can customize the web form to meet your business requirements.
    4. Click **Activate Version** to activate the Omniscript.