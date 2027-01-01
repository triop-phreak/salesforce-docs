---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c884d696b40daf09f0d707e4859d2e156fd089ebbedfaf33fc4741888c59137
title: Install the Actionable Relationship Center Templates for Manufacturing Prebuilt App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_arctemplate_install_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_arctemplate_install_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0cf0ac1a47ad4467b70fb8d557cceeb577bc2ad1bbaa192b7cb73ffb8c870f77
description: To use the templates available in the Actionable Relationship Center Templates for Manufacturing prebuilt app, first install the Actionable Relationship Center Templates for Manufacturing unmanaged package in your Salesforce org. The package contains four Actionable Relationship Center (ARC) relationship graph templates that you can use to create relationship graphs.
products:
  - Manufacturing
release: "264"
---
# Install the Actionable Relationship Center Templates for Manufacturing Prebuilt App

To use the templates available in the Actionable Relationship Center Templates for Manufacturing prebuilt app, first install the Actionable Relationship Center Templates for Manufacturing unmanaged package in your Salesforce org. The package contains four Actionable Relationship Center (ARC) relationship graph templates that you can use to create relationship graphs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80791e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80791e63 ">To install the Actionable Relationship Center Templates for Manufacturing
              package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80791e63 ">Download AppExchange Packages</td>

          </tr>
        </tbody>
      </table>

You can also manually create a package in the Learning trial org, add the components to the package, and then deploy the package in the target org. Unless you customize the prebuilt app in the Learning Trial org and want to deploy the customized version in your org, we recommend that you directly deploy the package in your org.

1. In a browser, enter the installation URL.
    
    The installation URL varies depending on where you want to install the package:
    
    - Production: [https://login.salesforce.com/packaging/installPackage.apexp?p0=04tWs000000Resb](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tWs000000Resb)
    - Sandbox: [https://test.salesforce.com/packaging/installPackage.apexp?p0=04tWs000000Resb](https://test.salesforce.com/packaging/installPackage.apexp?p0=04tWs000000Resb)
2. Enter your username and password for the Salesforce org where you want to install the package, and then click **Log In**.
3. Select **Install for All Users**, and click **Install**.
    
    The package can take a while to install. You receive an email when the installation is completed.
4. Click **Done**.
5. After the installation is complete, verify that the package is available in your org.
    1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
    2. Verify that the Actionable Relationship Center Templates for Manufacturing package is available on the page.
    3. Click the package name link.
    4. To view the list of the included components and their types, click **View Components**.

Use the templates available in the prebuilt app to create relationship graphs on the Actionable Relationship Center page in Setup. You can select these templates on the Custom Templates tab when you create a relationship graph.

![The templates in the Actionable Relationship Center for Manufacturing prebuilt app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_arc_templates_prebuilt_app.png)

After you create the relationship graph, use Lightning App Builder to add the ARC Relationship Graph component to the appropriate object record pages and Experience Cloud site pages.

#### See Also

- [Create a Custom ARC Relationship Graph](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_overview.htm&type=5&language=en_US)
- [Add ARC Relationship Graph Component to Record Pages](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_relationship_graph.htm&type=5&language=en_US)