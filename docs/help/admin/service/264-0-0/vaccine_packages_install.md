---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78e7da9cad40a66bc506d5f9a847f72139cf3d80d8ccbcd5e9ecfbe62100a22b
title: Install the Vaccine Cloud Eligibility Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/vaccine_packages_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.vaccine_packages_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b388073c47256b30e6e57e9d1dcf7c98ff5e0b776c166afc5f241aab0d768b43
description: Install the package and complete post-install steps.
products:
  - Salesforce Platform
release: "264"
---
# Install the Vaccine Cloud Eligibility Package

Install the package and complete post-install steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1273e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1273e60 ">To install a package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1273e60 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

Before installing the package, complete the prerequisites listed in [Considerations for the Vaccine Cloud Packages](https://help.salesforce.com/s/articleView?id=service.vaccine_packages_considerations_ve_pkg.htm&release=264.0.0&type=5 "Before you start, review the considerations and prerequisites for the Vaccine Eligibility Package.").

Complete the following steps to install the package.

1. Navigate to this URL in your browser: [https://install.work.com/products/vaccineplans](https://install.work.com/products/vaccineplans) the URL for installing the package.
    
    **Vaccine Eligibility Form (Form Only)** installs the Base Package and the Vaccine Eligibility Form Package. Select this package if you’re using a product other than Marketing Cloud Engagement to send the emails and texts.
    
    **Vaccine Eligibility Form and Updates** also installs the Vaccine Eligibility Updates Package. Select this package if you’re using Marketing Cloud Engagement to send the emails and texts.
2. Click the name of the package that you want to install and click **Install**.
3. Click **Log In to Start Pre-Install Validation**.
4. Select your org type. Enter your Salesforce username and password.
5. Click **Allow** to run the preinstall validation.
6. In the Connected to Salesforce box, confirm that you’re logged in to the correct org. If the preinstall validation fails, use the error messages in the installer to troubleshoot and complete the preinstallation requirements in your org. When you’re ready, return to the installer URL and try again.
7. Review the list of customizations the installer makes in your org.
8. Click **Install**. Click **Confirm** to accept the terms of use.
9. If you’re prompted to allow Metadeploy access for your org, click **Allow**.

Optionally, create record types for the objects we use for the vaccine eligibility form. Record types let you differentiate the lead, individual, and consent records for your vaccine form from other uses. To learn more, see [Tailor Business Processes to Different Users Using Record Types](https://help.salesforce.com/articleView?id=platform.customize_recordtype.htm&type=5&language=en_US).