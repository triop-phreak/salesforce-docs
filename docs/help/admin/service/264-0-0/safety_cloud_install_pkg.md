---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 306d695216756ee564ef7436181d04e4a745b5a7e99179a2d8265e1ba5a68276
title: Install the Safety Cloud Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/safety_cloud_install_pkg.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.safety_cloud_install_pkg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08140b83a2683e18e14b7bb67466a3d8e6fb1ce298d214a3f3fc329d71c7b514
description: Install the package to access the tools that help accelerate your deployment of COVID-19 Health Verification solutions.
products:
  - Salesforce Platform
release: "264"
---
# Install the Safety Cloud Package

Install the package to access the tools that help accelerate your deployment of COVID-19 Health Verification solutions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9783e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9783e60 ">To install a package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9783e60 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

Before installing the Safety Cloud and Safety Cloud Template packages, review [Considerations for Safety Cloud Packages](https://help.salesforce.com/s/articleView?id=service.safety_cloud_considerations.htm&release=264.0.0&type=5 "Safety Cloud includes a package for Safety Cloud and a package for Safety Cloud Templates. Before you install the packages, review the considerations and prerequisites.").

Additionally, complete these steps to ensure data protection.

- From Setup, in the Quick Find box, enter Data Protection and Privacy, and then select **Data Protection and Privacy**.
- Click **Edit**, select the **Make data protection details available in records** checkbox, and then save your changes.

We strongly recommend installing the package and testing the form in a sandbox or scratch org before using a production org. You can test the form and communications before deploying your implementation for recipients.

To install the Safety Cloud package, complete these steps.

1. Navigate to this URL in your browser: [https://install.salesforce.com/products/safetyCloud](https://install.salesforce.com/products/safetyCloud).
2. Select the **Safety Cloud and Safety Cloud Template Packages** plan.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-vaccine_cloud-264-0-0-production-enus/efba81cf-4df2-478b-9074-4524c9b354ed/images/icon_note.png)
    
    Note To use the template, you must accept the installer terms and conditions specific to the Safety Cloud Template package.
3. Click **Log In to Start Pre-Install Validation**.
4. Select your org type, and enter your Salesforce username and password.
5. To run the preinstall validation, click **Allow**.
6. In the Connected to Salesforce box, confirm that you’re logged in to the correct org.
    
    If the preinstall validation fails, use the error messages in the installer to troubleshoot and complete the preinstallation requirements. When you’re ready, return to the installer URL, and try again.
7. Review the list of customizations the installer makes.
8. To accept the terms of use, click **Install** and **Confirm**.
9. If you’re prompted to allow Metadeploy access for your org, click **Allow**.

Complete the configuration procedures for Safety Cloud.

#### See Also

- [Considerations for the Safety Cloud Packages](https://help.salesforce.com/s/articleView?id=service.safety_cloud_considerations.htm&release=264.0.0&type=5 "Safety Cloud includes a package for Safety Cloud and a package for Safety Cloud Templates. Before you install the packages, review the considerations and prerequisites.")