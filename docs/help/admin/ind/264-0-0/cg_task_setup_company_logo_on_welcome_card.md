---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72c68bb35242a9ef24140775c998055e82e45c897aeff598439a37f67e48d463
title: Set Up Company Logo on Summary Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_setup_company_logo_on_welcome_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_setup_company_logo_on_welcome_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f255e3583b3eb42e9ebd3540155c288f29a77ca0158c7641894a46caa886b58e
description: Upload a company logo to a sales organization and customize the framework contracts so the logo appears on the summary card of the Consumer Goods Cloud offline mobile app. Then deploy the customization to the app.
products:
  - Consumer Goods
release: "264"
---
# Set Up Company Logo on Summary Card

Upload a company logo to a sales organization and customize the framework contracts so the logo appears on the summary card of the Consumer Goods Cloud offline mobile app. Then deploy the customization to the app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42845e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42845e60 ">To configure file related list and add image as icon</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42845e60 ">
              <p style="margin-bottom:0;">CGCloud Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Set up the file related list to your sales organization.](https://help.salesforce.com/s/articleView?id=experience.admin_files_related_list_setup.htm&language=en_US)
    
    You can upload a PNG or JPG image with a maximum size of 560x460 pixels to the sales organization.
2. Add the logo image as icon to the sales organization.
    1. From the App Launcher, find and select **Sales Organization**.
    2. Select the sales organization that you want to add the logo to.
    3. In the Files related list of the sales organization, click Add Files and choose the image to upload.
        
        Alternatively, drag the image file directly onto the Files related list.
        
        The uploaded image record appears in the Files list.
    4. To open the uploaded image in preview mode, click the image.
    5. Click the down arrow in the preview header and then click **Edit File Details**.
    6. In Usage, set the image category to **Icon**.
    7. Save your changes.
3. Configure the mobile app framework to render the logo image with contracts and deploy the logo on the user cockpit screen.
    1. To fetch the logo image from the sales organization, in Visual Studio Code based Modeler, create a utility function in the relevant datasource contract and define the required bindings in the UI contract.
    2. Build the modified contracts by running this command in VS Code based Modeler: `sf modeler workspace build`
    3. Review the placement of the logo on the Your Day page in the simulator app. Make the necessary corrections and check the preview again.
    4. Generate the deployment package by running this command in VS Code based Modeler: `sf modeler workspace package`
    5. To deploy the customized contracts to sales rep users, from the App Launcher, find and select **Deployment Packages**.
    6. On the Deployment Packages page, import the deployment package and assign the modified design contract package to your CG Cloud offline mobile app users.
4. Verify the logo on the user cockpit page of the CG Cloud offline mobile app.
    1. Log in to the offline mobile app as a sales rep or tour driver.
    2. For the contract customization to take effect, complete the sync process.
    3. Open the Your Day page and on the Summary card, verify that the logo appears next to the name of the logged in user.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_example.png)

Example See the sample customization steps in [Define Company Logo on User Cockpit](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_company_logo_custom_contract_sample_definition.htm&release=264.0.0&type=5 "Customize the UI, lookup, datasource, and process contracts in Visual Studio (VS) Code based Modeler. Build the contracts and review the customization in the simulator app.").

- **[Define Company Logo on User Cockpit](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_company_logo_custom_contract_sample_definition.htm&release=264.0.0&type=5)**  
    Customize the UI, lookup, datasource, and process contracts in Visual Studio (VS) Code based Modeler. Build the contracts and review the customization in the simulator app.