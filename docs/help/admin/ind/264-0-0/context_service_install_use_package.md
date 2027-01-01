---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3937039c7f11b53091086be7cb88b520e2a452e7a29bc2e212d795e9dd47a776
title: Deploy a Context Definition Package to Target Organization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/context_service_install_use_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.context_service_install_use_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba712eb890a04fb7d79109527dfcabefde96e7d8d2825ad340859326d71597d3
description: Use Package Manager to build custom packages with selected context definitions. After you upload the package, the installation URL is available in Version Detail. The installation URL prompts the user to log in to the subscriber org and then enables them to install the package in any org and enable it when ready.
products:
  - Manufacturing
release: "264"
---
# Deploy a Context Definition Package to Target Organization

Use Package Manager to build custom packages with selected context definitions. After you upload the package, the installation URL is available in Version Detail. The installation URL prompts the user to log in to the subscriber org and then enables them to install the package in any org and enable it when ready.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> editions for Industries clouds where Context Service is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5329e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5329e74 ">To deploy and use a package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5329e74 ">Context Service Admin</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-context_service-264-0-0-production-enus/98e3c90f-e5ea-47f2-aa45-1ba51f832495/images/icon_important.png)

Important To use the context definition imported in a package, make sure that the required permissions for that context definition are enabled in the target org.

1. Click the installation URL on the Version Detail window or copy and paste the URL on a browser window.
2. Enter the username and password of the org where you want to install your package.
3. Select one of these options:
    1. Install for admins only
    2. Install for all users
    3. Install for specific profiles
4. Click **Install**.