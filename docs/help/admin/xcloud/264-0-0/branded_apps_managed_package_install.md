---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e18609a67378b6ac613e2e0291d89a5dc5c39a0e386228becf3fcabfb9c00251
title: Install a Managed Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_managed_package_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_managed_package_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d99628c5dbc7862ae8e91319c336be2441430f5f58b04dfe67616a0916ce984
description: Install a managed package for your app.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Install a Managed Package

Install a managed package for your app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18225e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18225e59 ">To create and modify a Mobile Publisher project:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18225e59 ">Manage mySalesforce Apps</td>
          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)

Important If you’re testing a Sandbox Experience Cloud site, [install the managed package](https://help.salesforce.com/s/articleView?id=xcloud.distribution_installing_packages.htm&type=5&language=en_US) in the sandbox to avoid functionality issues.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)

Important This topic only applies to Government Cloud customers, whose apps still use the legacy connected apps framework. The majority of Mobile Publisher customers, whose apps use the [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_eca_migration.htm&language=en_US) framework, don't need to request, install, or maintain managed packages to use Mobile Publisher.

1. From Setup, in the Quick Find box, enter Mobile Publisher, and then select **Mobile Publisher**.
2. Click **Continue** next to the listing for the iOS app.
    
    ![Install managed package](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/mys1_branded_apps_install_package.png)
3. Click **Install Package**.
    
    A pop-up window lists the steps to take to install the managed package. It also includes the installation URL for the package.
    
    Sometimes when you install a package, you see the message: "You're installing a non-Salesforce Application that is not authorized for distribution as part of Salesforce's AppExchange Partner Program." This message is expected because the managed package isn’t from the AppExchange repository. To verify the package that you intend to install, review the details below the message such as the App Name, Publisher, Version Name, Version Number, and Description. Before installing the Managed Package, acknowledge that you read and agreed to the message.
    
    When prompted, select **All Users**, not **Admin Users Only.**
4. To copy the URL, click **Copy link**.
5. Log in to where you want to test.
6. Paste the URL into your browser’s address bar.
7. To install the managed package, follow the on-screen instructions.
8. Be sure to install the managed package for all the licensed orgs that run your branded app.
9. Repeat these steps for the Android version of the app.

After you install the managed packages, you can begin beta testing.