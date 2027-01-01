---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe3c3af6d0bb16659058499fef95829b5e37c8dab2688c0eaf292c39924cc7ac
title: Install Salesforce Maps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_installation.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_installation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98b2c5ea283984c763d4841b6de4c62c4dd2e32ee60653d8c1f3f4dd536a9f8c
description: Install Salesforce Maps in a sandbox first and test it before deploying to production.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Install Salesforce Maps

Install Salesforce Maps in a sandbox first and test it before deploying to production.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong> and <strong>Salesforce Classic</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d12039e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12039e80 ">To install Salesforce Maps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12039e80 ">Download AppExchange Packages</td>

          </tr>
        </tbody>
      </table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/images/icon_warning.png)

Warning Before you install, check whether your org enforces Proof Key for Code Exchange (PKCE). Create a connected app exception for Maps with your security team. Otherwise, Maps OAuth fails during setup.

1. [Access the Salesforce Maps managed package](https://sfdc.co/SFMapsInstall). Then log in to Salesforce.
2. Install in a full copy sandbox first (log in at test.salesforce.com), and then repeat in production after you test.
3. Select **Install for Admins Only**.
4. Click **Install**.
5. Select **Yes, grant access to these third-party websites**, and then click **Continue**.
6. If a message says that installation is taking longer than expected, click **Done** and wait for the completion email.
    
    You get an email when installation finishes. Until Salesforce provisions your Maps licenses (up to 72 hours), **Installed Packages** can show the package as a trial. It stays installed after provisioning completes.
7. After you install the package, confirm that it's available. Go to **Setup > Installed Packages** and click **Configure** next to the Salesforce Maps package to open the configuration menu. You don't configure anything yet—giving users access comes next.

You installed the Salesforce Maps package in your org.

For environment and sandbox planning, see [Plan Your Salesforce Maps Deployment](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_plan_deployment.htm&release=264.0.0&type=5 "Confirm that you have a supported edition, the required licenses, and complete address data before you install Salesforce Maps.").

- **[Data Privacy and Third-Party Interactions](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_data_privacy.htm&release=264.0.0&type=5)**  
    Salesforce Maps uses a combination of internal Salesforce services and trusted third-party providers to provide location-based functionality.