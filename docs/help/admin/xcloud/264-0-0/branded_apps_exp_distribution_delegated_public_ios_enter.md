---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 850737e7c65f156fd8297a344e4f9f06be99c70de4b77719912eef2b69728beb
title: Enter Your Apple Developer Information into Your Mobile Publisher Project
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_exp_distribution_delegated_public_ios_enter.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_distribution_delegated_public_ios_enter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bc0c7d202839ae2f508dac3d23933368bd40cb7bc7622ffc5edb400a513379a
description: After your prep work, return to your Mobile Publisher project and enter your Apple Developer Team Account information.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Enter Your Apple Developer Information into Your Mobile Publisher Project

After your prep work, return to your Mobile Publisher project and enter your Apple Developer Team Account information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2608e87">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2608e87 ">To create and modify a Mobile Publisher project:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2608e87 ">Manage mySalesforce Apps</td>

          </tr>
        </tbody>
      </table>

1. In Mobile Publisher, go to the App Distribution section.
    
    ![Add iOS account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_ios_acct.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)
    
    Note The screenshot above shows the public distribution view. If you selected private distribution, the App Distribution section shows a **Private Distribution Information** subsection below the Developer Team Account area.
2. Click **Add** to enter your Apple Developer Team Account information.
    
    ![Add Apple developer team account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_ios_dev_team_acct.png)
    
    - Name is chosen by you for internal use only.
    - Team Name is the name from your Apple Developer Account.
    - Issuer ID is the ID from your App Store Connect.
    - Key ID is the ID from your App Store Connect.
    - Apple Private Key is the key downloaded from App Store Connect.
3. Save your changes.
4. For **private distribution only**: in the Private Distribution Information section, click **\+ Add** to enter your Apple Deployment Programs Account.
    
    ![Add Apple Business Manager account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_ios_deploy_acct.png)
    
    - Organization Name is the registered name of your Apple Business Manager.
    - Organization DEP Customer ID is the Organization ID listed in your Apple Business Manager. Sometimes this is referred to as Organization ID.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)
    
    Important You need a separate Apple Business Manager (ABM) ID for each country where you want to privately distribute your app.
    
    To find these values, go to [business.apple.com](https://business.apple.com) and log in as a user with the Administrator role. Click your name in the bottom-left sidebar, navigate to **Preferences**, and select **Enrollment Information**. Your Organization Name and Organization DEP Customer ID appear under the Organization Info section.

If all fields are correct, your iOS distribution setup is complete.