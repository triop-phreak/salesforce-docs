---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b8511b807eb9e675ef373672675a5aaf1456bb389a087071f7f162c9600240a
title: Get Your Org Ready for the Group Benefits App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_group_benefits_app_prereq.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_group_benefits_app_prereq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1811360ad827c075d752e2087b0a37765d792dee0a3bfeebf5eb0971fc0966a
description: Make sure you have the required managed packages installed, set up the account and contract pages, configure the security settings required by app components, and verify Omnistudio settings.
products:
  - Health
release: "264"
---
# Get Your Org Ready for the Group Benefits App

Make sure you have the required managed packages installed, set up the account and contract pages, configure the security settings required by app components, and verify Omnistudio settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, the Insurance managed package, and the Insurance Industries Extension managed package</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d147167e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d147167e66 ">To customize related lists, assign a page as the app default, and modify session
              settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d147167e66 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d147167e66 ">To set field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d147167e66 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Confirm that the Insurance managed package and the Insurance Industries Extension managed package are installed.
    1. From Setup, in the Quick Find box, enter Packages, and then select **Installed Packages**.
    2. Confirm that the Vlocity Insurance (vlocity\_ins) and Insurance Industries Extension (vlocity\_ins\_fsc) packages are installed.
        
        If the packages aren’t installed, complete the prerequisite tasks and then install them. See [Installation and Upgrades](https://help.salesforce.com/s/articleView?id=ind.insurance_install_or_upgrade_insurance.htm&language=en_US).
2. Add related lists to account and contract pages.
    1. From Setup, in Object Manager, find and select **Account**. Click **Page Layouts**, and then click **Account Layout**. Add the Contracts related list to the layout.
    2. In Object Manager, find and select **Contract**. Click **Page Layouts**, and then click **Contract Layout**. Add the Insurance Contracts and Contract Group Plans related lists to the layout.
3. Set the Account page layout as the default for the Group Benefits app.
    1. From the App Launcher, find and select **Accounts**.
    2. Open a business account.
    3. Confirm that the page shows your page layout changes.
    4. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/gear.png), and then select **Edit Page**.
    5. Click **Save** and then click **Activation**.
    6. In the Activation: Account Record Page screen, go to the App Default tab.
    7. Click **Assign as App Default**.
    8. In the Select Apps screen, click **Group Benefits App**.
    9. Click **Next**, click **Next** again, and then click **Save**.
4. Configure Lightning Web Security so that users can upload .csv files with census data.
    1. From Setup, in the Quick Find box, enter Session Settings, then select **Session Settings**.
    2. Select **Use Lightning Web Security for Lightning web components and Aura components**.
5. Verify Omnistudio settings.
    1. From Setup, in the Quick Find box, enter Omnistudio, and then select **OmniStudio Settings**.
    2. Confirm that **Managed Package Runtime** is disabled.
    3. Confirm that **Deploy Custom Lightning Web Components in Standard Runtime** is enabled.