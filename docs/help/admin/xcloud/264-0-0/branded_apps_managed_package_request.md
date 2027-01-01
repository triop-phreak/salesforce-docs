---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3860fcac23c648cfa9d0ff228291752280690fb90da49b807aecfd96faa356d
title: Request a Managed Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_managed_package_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_managed_package_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c30f349a8447dff8a04fd8835ea56ad6d81deb9da522aa75a23150164a9efdb
description: Before you can beta test your apps, request a managed package for your Android and iOS apps.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Request a Managed Package

Before you can beta test your apps, request a managed package for your Android and iOS apps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15558e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15558e58 ">To create and modify a Mobile Publisher project:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15558e58 ">Manage mySalesforce Apps</td>
          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)

Important This topic only applies to Government Cloud customers, whose apps still use the legacy connected apps framework. The majority of Mobile Publisher customers, whose apps use the [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_eca_migration.htm&language=en_US) framework, don't need to request, install, or maintain managed packages to use Mobile Publisher.

1. From Setup, enter Mobile Publisher in the Quick Find box, then select **Mobile Publisher**.
2. Click **Continue** next to the listing for the iOS app.
    
    ![Request managed package](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/mys1_branded_apps_request_package.png)
3. Click **Request Package**.
4. Click **Done**.
    
    This sends a request to Salesforce so we can begin generating the managed package.
5. Repeat the same steps for the Android app.

The process to generate managed packages takes some time. Salesforce sends you an email when your Android and iOS packages are available and ready to install. Note that you receive two separate emails: one for the Android app and one for the iOS app.