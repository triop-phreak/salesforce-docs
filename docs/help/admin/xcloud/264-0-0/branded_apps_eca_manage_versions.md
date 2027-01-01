---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51664becb3e54ab22d0675d6387635353375c826c46d4dc906cf213b06b9f6af
title: Manage External Client App Versions in Mobile Publisher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_eca_manage_versions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_eca_manage_versions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6894dd4ca2530f6664f0971592096291cb3819b71c1ef809ebefadd165477fc7
description: After you set up your external client app, you can see its settings in the External Client App Settings tab.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Manage External Client App Versions in Mobile Publisher

After you set up your external client app, you can see its settings in the External Client App Settings tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10571e89">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10571e89 ">To create and modify a Mobile Publisher project:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10571e89 ">Manage mySalesforce Apps</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10571e89 ">To create and modify a site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10571e89 ">Create and Set Up Experiences</td>

          </tr>
        </tbody>
      </table>

1. Click **View** to see the ECA’s detail page and version history. The version history includes where the ECA is deployed.
    
    ![ECA detail page, with the option of creating a new version.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/eca_versions.png)
2. After an ECA is deployed, you can't edit its name or icon. To change either, > click **\+ New Version** to create and deploy a new version. You can still change policy configurations (lock screen, OAuth, custom attributes) at any time without a new version. See [Set Policy Configurations for External Client Apps in Mobile Publisher](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_policy_config.htm&release=264.0.0&type=5 "Policy configurations for your external client apps include lock screen policies, OAuth policies, and any custom attributes you want to add to your app. Policy configurations apply to the deployed version of the ECA. You can change policy configurations without creating a new ECA version. Policy changes take effect immediately. You don't need to redeploy or create a new ECA version. You can change a policy in a sandbox to test it, then make the same change in production.") for more information.
3. Clicking **\+ New Version** takes you back to the ECA setup form, pre-filled with the details from your last version. The version number is automatically updated.
4. To view older versions, click **View more**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)
    
    Note You can redeploy an older version from the version history if you need to roll back. After the initial ECA deployment to the production org, new versions can be first deployed to sandbox for testing, and then deployed to production org if testing on sandbox was successful.

You can only have one ECA version in an org.