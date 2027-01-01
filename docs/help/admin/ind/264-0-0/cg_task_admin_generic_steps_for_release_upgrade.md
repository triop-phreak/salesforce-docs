---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a77294e1deef795640db2f144818ccd26d0b9bf8374588326e228a0451c1edb3
title: Upgrade to a Consumer Goods Cloud Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_generic_steps_for_release_upgrade.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_generic_steps_for_release_upgrade.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b310bff5169be41e7c3df9cb2403bdf9cda25a2fbceac83a664368ed86e2faf2
description: Consumer Goods Cloud has three major releases (Spring, Summer, and Winter) in a year, to introduce features that improve the performance, security, logic, and usability of the Salesforce org, but that can also affect your existing customizations.
products:
  - Consumer Goods
release: "264"
---
# Upgrade to a Consumer Goods Cloud Release

Consumer Goods Cloud has three major releases (Spring, Summer, and Winter) in a year, to introduce features that improve the performance, security, logic, and usability of the Salesforce org, but that can also affect your existing customizations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78816e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78816e58 ">For installation of the latest packages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78816e58 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Each major release in Consumer Goods Cloud consists of upgrades to all Consumer Goods Cloud packages:

- Consumer Goods Cloud Managed Packages
- Consumer Goods Cloud mobile app
- Design contracts for Visual Studio Code Based Modeler

For a complete and successful upgrade to a Consumer Goods Cloud release, upgrade the Consumer Goods Cloud packages in this sequence:

1. To upgrade the Consumer Goods Cloud Managed Package on your Salesforce sandbox org, go to http://industries.force.com/cgcloud.
2. To assign permission sets and upload files to Salesforce, complete all post-installation tasks.
3. Test the features on the latest version of the Consumer Goods Cloud Desktop app (sandbox).
4. To upgrade or update Visual Studio Code based Modeler, install the latest Modeler CLI plugin by running this command: `sf plugins update`.
5. Upload the deployment zip into the Salesforce org (sandbox):
    1. Create a package and upload the zip file to the package in the **Deployment Packages** tab on Sync Management.
    2. Assign and publish the deployment package to all users or selected groups of users.
6. To apply the changes in the deployment package, download the latest version of the Consumer Goods Cloud mobile app from the Apple App Store or the Google Play Store.
7. Test the features in the latest version of the Consumer Goods Cloud mobile app on your handheld devices such as mobile and tablet.
8. Deploy the package into production:
    1. Install the Managed Package in the Salesforce org (production).
    2. Complete all post-installation tasks.
    3. Create a package in Salesforce (production) and upload the deployment zip created in step 14 in the **Deployment Packages** tab on Sync Management.
    4. Assign and publish the deployment package to all users or selected groups of users.

#### See Also

- [Salesforce Sandbox Preview Guide](https://sandbox-preview-prd-24f76e67b11e.herokuapp.com/?_ga=2.130326351.1158844274.1693791847-2003969052.1692292131)
- [Install or Upgrade Managed Packages](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_install_managed_packages.htm&type=5&language=en_US)
- [Post-Installation Tasks](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_install_managed_packages_postreqs.htm&type=5&language=en_US)
- [Update Modeler CLI Plugin](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_installation_update_modeler_salesforce_cli_plugin.htm&type=5&language=en_US)
- [Download Modeler Design Contracts](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_model_app_designcontract_download.htm&type=5&language=en_US)