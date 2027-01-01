---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c6240480be2fc0170444061b5eea82148dba269bd16f0733482011c5665b783
title: Perform Post Deployment Steps for Customer Acquisition Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/perform_post_migration_steps_on_the_target_org_cam_os_enabled.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.perform_post_migration_steps_on_the_target_org_cam_os_enabled.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6a518210143e69aa9d94eedf5951188a01b5996ea7d9322b97afc7461a5b115
description: After deploying Customer Acquisition Management resources, complete these post-deployment steps on your org.
products:
  - Energy and Utilities
release: "264"
---
# Perform Post Deployment Steps for Customer Acquisition Management

After deploying Customer Acquisition Management resources, complete these post-deployment steps on your org.

## Grant Access to Apex Classes

Grant the guest user profile access to the Apex Classes for Customer Acquisition Management.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">vlocity_cmt.ActionDisplayController</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">vlocity_cmt.BusinessProcessController</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">vlocity_cmt.BusinessProcessDisplayController</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">vlocity_cmt.ComponentController</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">vlocity_cmt.CpqAppHandler</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">vlocity_cmt.DefaultDROmniScriptIntegration</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">vlocity_cmt.FlexCardController</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">vlocity_cmt.FlexRuntime</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">vlocity_cmt.IntegrationProcedureService</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">vlocity_cmt.ITrigger</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">vlocity_cmt.LWCCardController</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">vlocity_cmt.LWCDatasource</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">vlocity_cmt.LWCDesignerController</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">vlocity_cmt.NewportUtilities</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">vlocity_cmt.PlatformObjectMappings</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">vlocity_cmt.VEEAppHandler</td></tr></tbody></table>

1. Go to **Setup**.
2. In the Search Setup box, search VEE Digital, and click **VEE Digital Sales Site Guest User**.
3. In the User Detail section of the VEE Digital Sales Site Guest User page, click **VEE Digital Sales Profile**.
4. Grant access to Apex Classes.
    1. In the Apps section of the VEE Digital Sales Profile page, click **Apex Class Access**.
    2. Click **Edit**.
    3. Add the Apex classes listed above from the Available Apex Classes to the Enabled Apex Classes.
    4. Save your changes.
5. Grant custom permissions.
    1. In the Apps section of the VEE Digital Sales Profile page, click **Custom Permissions**.
    2. Click **Edit**.
    3. Add **VEEDigitalOrderPermission** to Enabled Custom Permissions.
    4. Save your changes.

## Manage Licenses for Customer Acquisition Management

Verify Energy and Utilities licenses, platform licenses, and add-on licenses for the Customer Acquisition Management application.

1. Ensure that you have the following Energy licenses:
    
      
    | License Name | Managed Permission Set | Description |
    | --- | --- | --- |
    | Energy & Utilities Base | EAndUCloudBaseRuntime | Allows users to access Energy & Utilities Cloud base features. |
    | Energy & Utilities Base Service | EAndUCloudServiceRuntime | Allows users to access Energy & Utilities Service applications. For example, Contact Center Console. |
    | Energy & Utilities Base Sales | EAndUCloudSalesRuntime | Allows users to access Energy & Utilities Sales applications. For example, Customer Acquisition Management and Large Account Sales Management. |
    | Energy & Utilities Cloud for Digital Experience User | EAndUCloudCCRuntime | Enables access to Energy & Utilities Sales application for Digital Experience users. |
    | Energy & Utilities Base for Digital Experience Partner | EAndUCloudPCRuntime | Enables access to Energy & Utilities applications for Digital Experience Partner users. |
2. Ensure that you have the following Platform licenses and Add-on licenses:
    
    Platform Licenses:
    
    - eandudigitalsales
    - eanduselfserviceportal
    - energyandutilitiescloud
    
    Add on Licenses
    
    - OmniStudioDesignerAddon 10
    - OmniStudioRuntimeAddon 10
    - OmniStudioRuntimeCCAddon 10

If you're missing any licenses, contact your Salesforce Account Executive.

## Assign Permissions to System Admin Profile

Assign permissions to your system administrator, then configure email notifications for the scheduling caching job.

1. Go to **Setup**.
2. To enable enhanced profile user interface, follow these steps:
    1. In the Quick Find box, search User, and click **User Management Settings** from the search results.
    2. Enable **Enhanced Profile User Interface**.
        
        With Enhanced Profile User Interface, you can easily navigate to profile-related options.
3. To set system administrator settings, follow these steps:
4. In the Quick Find box, search Profile, and click **Profiles** from the search results.
5. Click **System Administrator** profile.
6. Under the System Administrator profile, to set the Vlocity Scheduled Jobs and EUC Administration tabs on by default, follow these steps:
    1. In the **Apps** section, click **Object Settings**.
    2. In the **Object Settings** list, select **Vlocity Scheduled Jobs**.
    3. Click **Edit**.
    4. Set the **Tab Settings** to **Default On**.
    5. Click **Save**.
    6. In the **Object Settings** list, select **EUC Administration**.
    7. Click **Edit**.
    8. Set the **Tab Settings** to **Default On**.
    9. Click **Save**.
7. Under the System Administrator profile, to set the Custom Settings, follow these steps:
    1. In the **Apps** section, click **Custom Setting Definitions**.
    2. Click **Edit**.
    3. From the **Available Custom Setting Definitions** column, select **sfiEnergyCAMModifiedProductsCode** and **sfiEnergyCAMProductImages**, then click **Add** to move them to the **Enabled Custom Setting Definitions.** column.
    4. Click **Save**.
8. To add the Email Address List field to the VEEDigitalSalesVIPCaching job, follow these steps:
    1. From the App Launcher, under All Items, click **Vlocity Scheduled Jobs**.
    2. Click **VEEDigitalSalesVIPCaching**.
    3. Switch to Salesforce Classic.
    4. In the **VEEDigitalSalesVIPCaching** Job Detail page click **Edit Layout**.![Edit Layout in Job Detail page in Salesforce Classic](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/eu_cam_oson_editlayout.png)
    5. Drag and drop the **Email Address List** field in the Vlocity Scheduled Job Detail section, and **Save** your changes.

## Set Up Omni Interaction Configurations

Set up the Omni Interaction Configurations for Customer Acquisition Management.

1. Go to **Setup**.
2. In the Quick Find box, search Omni, and click **Omni Interaction Configuration** from the search results.
3. Click **New Omni Interaction Configuration** and add the following configurations and click **Save**:
    
     
    | **Label** and **Name** | **Value** |
    | --- | --- |
    | EnableLegacyOmniScriptDesignerForLWC | true |
    | RollbackDRChanges | true |
    | RollbackIPChanges | true |
    | ShowLegacyOmniStudioUi | true |
4. In the Quick Find box, search Omnistudio, and click **OmniStudio Settings** from the search results.
5. Disable **Standard OmniStudio Runtime**.

## Configure Permissions for Guest User Profile

For the Guest User profile for Customer Acquisition Management, add sharing rules, assign permission set licenses, and grant access to necessary org settings.

1. Go to **Setup**.
2. To add sharing rules for the Guest User Profile, follow these steps:
    1. In the Quick Find box, search Sharing, and click **Sharing Settings** from the search.
    2. Under the Sharing Rules section, search for **Omni Data Transformation Sharing Rules**.
    3. Click **New** to add a sharing rule.
    4. In the **Step 1: Rule Name** section, enter a **Label** and **Rule Name**.
    5. Select the following field details.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                    <colgroup>
                      <col style="width:25%">
                      <col style="width:25%">
                      <col style="width:25%">
                      <col style="width:25%">
                    </colgroup>
                    <thead class="slds-text-title_caps ">
                      <tr class="">
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71924e1019">Rule Type</th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71924e1022">Criteria</th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71924e1025">Share with</th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71924e1028">Access Level</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="">
                        <td data-label="Rule Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d71924e1019 ">Guest user access, based on criteria</td>

                        <td data-label="Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d71924e1022 ">
                          <p>Field: Active</p>
                          <p>Operator: Equals</p>
                          <p style="margin-bottom:0;">Value: True</p>
                        </td>

                        <td data-label="Share with" class="slds-cell-wrap" style="vertical-align:top;" headers="d71924e1025 ">VEE Digital Sales Site Guest User</td>

                        <td data-label="Access Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d71924e1028 ">Read Only</td>

                      </tr>
                    </tbody>
                  </table>
    6. Save your changes.
    7. Under the Sharing Rules section, search for **Data Mapper Bulk Data Sharing Rules**.
    8. Click **New** to add a sharing rule.
    9. In the **Step 1: Rule Name** section, enter a **Label** and **Rule Name**.
    10. Select the following field details.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                    <colgroup>
                      <col style="width:25%">
                      <col style="width:25%">
                      <col style="width:25%">
                      <col style="width:25%">
                    </colgroup>
                    <thead class="slds-text-title_caps ">
                      <tr class="">
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71924e1128">Rule Type</th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71924e1131">Criteria</th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71924e1134">Share with</th>
                        <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71924e1137">Access Level</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr class="">
                        <td data-label="Rule Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d71924e1128 ">Guest user access, based on criteria</td>

                        <td data-label="Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d71924e1131 ">
                          <p>Field: Data Mapper Bulk Data Name</p>
                          <p>Operator: Not Equal To</p>
                          <p style="margin-bottom:0;">Value: Null</p>
                        </td>

                        <td data-label="Share with" class="slds-cell-wrap" style="vertical-align:top;" headers="d71924e1134 ">VEE Digital Sales Site Guest User</td>

                        <td data-label="Access Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d71924e1137 ">Read Only</td>

                      </tr>
                    </tbody>
                  </table>
    11. Save your changes.
3. In the Search Setup box at the top of the page, search Guest User, and click **VEE Digital Sales Site Guest User** from the search.
    1. Assign the following Permission Set Licenses to your Guest User Profile:
        
        - Business Rules Engine Runtime
        - OmniStudio
        - Energy & Utilities Base Sales
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)
        
        Note Add the Permission Sets for the Guest User according to the list in [Customer Acquisition Management Personas and Required Permission Sets](https://help.salesforce.com/s/articleView?id=ind.energy_t_customer_acquisition_management_personas_andrequired_permission_sets_292080.htm&release=264.0.0&type=5 "Common personas in Customer Acquisition Management include sales agents, sales administrators, prospective, and existing customers. Learn more about the recommended permissions for these users.").
    2. Under **User Detail**, in **Profile**, click **VEE Digital Sales Profile**.
        
        The VEE Digital Sales Profile page is displayed.
    3. Under System, click **System Permissions**.
    4. Click **Edit**, then enable the system permission **Grant users access to Industries Interaction Calculation features**.
    5. In the VEE Digital Sales Profile page, under Apps, click **Object Settings**.
    6. In the Object Settings list, click **Expression Sets**.
    7. Click **Edit**.
    8. Under Object Permissions, enable the **Read** permission, then **Save** your settings.
    9. In the Object Settings list, click **Expression Set Versions**.
    10. Click **Edit**.
    11. Under Object Permissions, enable the **Read** permission, then **Save** your settings.

## Add Community URL to Remote Site Settings

Configure the remote site settings to include the community domain URL for Customer Acquisition Management.

1. Click the App Launcher, then click Vlocity Cards. Right-click anywhere in the tab, and select **Frame Source** to open the iframe in a new browser tab. Copy your domain from the address bar. For example, the domain will be either one of the following formats: .
    
    - https://<myDomain>--<vlocityNameSpace>.visualforce.com
    - https://<myDomain>--<vlocityNameSpace>.vf.force.com
2. Go to **Setup**.
3. In **Quick Find**, enter Remote and click **Remote Site Settings**.
4. Click **New Setting** and create the entry with the required values:
    
    - Remote Site Name - Enter LWC\_CS
    - Remote Site URL - Enter the copied URL in the same format as it was in Step 2:
        
        - https://<myDomain>--<vlocityNameSpace>.visualforce.com
        - https://<myDomain>--<vlocityNameSpace>.vf.force.com
    - Enable **Active** checkbox.
    - Click **Save**.

## Configure the Customer Acquisition Management Application OmniScript

Reactivate the application **VEEDigitalOrder** OmniScript to display product images.

1. To deactivate the Customer Acquisition Management omniscript, follow these steps:
    1. In the App Launcher, go to All Items and click **OmniScripts**.
    2. In the Quick Find box, search **VEEDigitalOrder** and click the latest version.
    3. Click **Deactivate Version.**.
2. Expand the step **stepGetContextDetails**, select **VEEQuoteType** element.
3. To set the image for the Electricity product, follow these steps:
    1. In the right panel, click **VEEElectricityOnly** value to open the Edit screen.
    2. In **Choose Existing Image**, select **ElectricityNew.png**.
    3. Click **Save**.
4. To set the image for the Gas product, follow these steps:
    1. In the right panel, click **VEEGasOnly** value to open the Edit screen.
    2. In **Choose Existing Image**, select **GasNew.png**.
    3. Click **Save**.
5. To set the image for the Dual Fuel product, follow these steps:
    1. In the right panel, click **VEEDualFuel** value to open the Edit screen.
    2. In **Choose Existing Image**, select **DualFuelNew.png**.
    3. Click **Save**.
6. Click **Activate** to activate the OmniScript.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)
    
    Note If the OmniScripts become unresponsive during the setup of Customer Acquisition Management, follow the steps provided in [Troubleshoot Customer Acquisition Management: Initial Setup Issues](https://help.salesforce.com/s/articleView?id=ind.energy_t_troubleshoot_customer_acquisition_management_292452.htm&release=264.0.0&type=5 "Resolve commonly encountered problems while setting up or using the Customer Acquisition Management application. For each listed problem, a workaround or a probable cause of the issue is provided. In case you do not find your issues listed on this page, or the workaround provided does not work for you, contact Salesforce Support.").

## Update Product Images for Customer Acquisition Management Site

Update the sample products in the target org with custom images.

The **sfiEnergyCAMProductImages** custom setting maps the product codes with the unique **Product\_Image** field. Before you run the **Update Images** job, ensure that all the product images have the same **Document Name** and **Document Unique Name** as their corresponding **Product\_Image** field, based on [Product Image Mapping](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/3m000000nXr2/mdww.IS_7dJFBImOfOTQlPEDHUsHPCoip.XYZhT0ia0) sheet of the Bill of Materials for Customer Acquisition Management.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note To check the **Document Name** and **Document Unique Name** of product images in your org, follow these steps:

- Switch to Salesforce Classic.
- Click + to open **All Tabs**.
- In the All Tabs list, click **Documents**.
- Under Document Folders, select the **ProductConsole** folder, then click **Go!**
- Click **Edit** beside the listed product images to verify the **Document Name** and **Document Unique Name**.

1. Go to Setup. Search and open **Custom Settings**.
2. Click **Manage** next to **sfiEnergyCAMProductImages**.
3. Click **New** to add a product. Map the records for all sample products provided in the Customer Acquisition Management app using the table below
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:33.33333333333333%"> <col style="width:33.33333333333333%"> <col style="width:33.33333333333333%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Product_Code</td><td class="slds-cell-wrap" style="vertical-align:top;">Product_Image</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Prepaid Electricity Tariff</td><td class="slds-cell-wrap" style="vertical-align:top;">PD_PREPAID_ELECTRICITY_TARIFF</td><td class="slds-cell-wrap" style="vertical-align:top;">Default_Elec_Prepaid_Tariff_Img</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Dual Fuel (Elec &amp; Gas) Tariff</td><td class="slds-cell-wrap" style="vertical-align:top;">PD_DUAL_FUEL_ELEC_GAS_TARIFF</td><td class="slds-cell-wrap" style="vertical-align:top;">Default_Elec_Gas_Tariff_Img</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Day/Night Tariff</td><td class="slds-cell-wrap" style="vertical-align:top;">PD_DAY_NIGHT_TARIFF</td><td class="slds-cell-wrap" style="vertical-align:top;">Default_Elec_DayNight_Tariff_Img</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Green Energy Tariff</td><td class="slds-cell-wrap" style="vertical-align:top;">PD_GREEN_ENERGY_TARIFF</td><td class="slds-cell-wrap" style="vertical-align:top;">Default_Elec_Green_Tariff_Img</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Gas Standard Tariff</td><td class="slds-cell-wrap" style="vertical-align:top;">PD_GAS_STANDARD</td><td class="slds-cell-wrap" style="vertical-align:top;">Default_Gas_Standard_Tariff_Img</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Solar Panel Starter kit</td><td class="slds-cell-wrap" style="vertical-align:top;">AD_SOLAR_PANELS</td><td class="slds-cell-wrap" style="vertical-align:top;">Default_Solar_Starter_Img</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Boiler Insurance</td><td class="slds-cell-wrap" style="vertical-align:top;">AD_BOILER_INSURANCE</td><td class="slds-cell-wrap" style="vertical-align:top;">Default_Boiler_Insurance_Img</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Smart Thermostat</td><td class="slds-cell-wrap" style="vertical-align:top;">AD_SMART_THERMOSTAT</td><td class="slds-cell-wrap" style="vertical-align:top;">Default_Smart_Thermostat_Img</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Energy Audit</td><td class="slds-cell-wrap" style="vertical-align:top;">AD_ENERGY_AUDIT</td><td class="slds-cell-wrap" style="vertical-align:top;">Default_Energy_Audit_Img</td></tr></tbody></table>
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)
    
    Note Ensure that your images have the correct unique names as listed under Product\_Image.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)
    
    Note For every image, deselect **IsImageUpdated** to ensure that the Update Images job picks up the image. ![IsImageUpdated checkbox](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/cam_image_job.png)
    
    You can also find the complete list of products and their mapped images in the [Product Image Mapping](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/3m000000nXr2/mdww.IS_7dJFBImOfOTQlPEDHUsHPCoip.XYZhT0ia0) sheet of the Bill of Materials for Customer Acquisition Management.
4. In the App Launcher, go to All Items and click **EUC Administration**.
5. Under CAM Administration, click **Product-related jobs**.
6. To update images of all products set in the **sfiEnergyCAMProductImages**, under **Update Images**, click **Start**.
    
    To check for completion of this job, go to Setup and search Apex Jobs. You may find multiple instances of jobs that are in progress. Wait until all jobs are completed before proceeding.

All sample products are updated with custom images.

## Recreate Product Attributes

Regenerate the JSON Attribute fields for products managed through the Product Console. For products that are managed in Product Console, you can run this batch job in case the JSONAttribute gets out-of-sync with the attributes that are assigned to the product.

1. In the App Launcher, go to All Items and click **EUC Administration**.
2. Under CAM Administration, click **Product-related** jobs.
3. To run the EPCProductAttribJSONBatchJob, under **Recreate Product Attribute**, click **Start**.
    
    To check for completion of this job, go to Setup and search Apex Jobs. Look for the status of the job named EPCProductAttribJSONBatchJob. Wait until all jobs are completed before proceeding.

## Run Maintenance Jobs and Refresh the Application Cache

Run standard administrative maintenance jobs to refresh the product hierarchy in the cache. You also need to refresh cached API Response records.

1. In the App Launcher, click **Vlocity CMT Administration**.
2. Select **Maintenance Jobs**.
    1. Run [Clear Managed Platform Cache](https://help.salesforce.com/s/articleView?id=ind.comms_clear_managed_platform_cache.htm&language=en_US).
    2. Run [Product Hierarchy Maintenance](https://help.salesforce.com/s/articleView?id=ind.comms_product_hierarchy_maintenance.htm&language=en_US). Make sure to select the option **Delete Old Data**.
    3. Run [Refresh Platform Cache](https://help.salesforce.com/s/articleView?id=ind.comms_refresh_platform_cache.htm&language=en_US).
3. Go back to **Vlocity CMT Administration** and select **EPC Jobs**.
    1. Run [Create Default Pricing Variables and Bindings](https://help.salesforce.com/s/articleView?id=ind.comms_create_default_pricing_variables_and_bindings.htm&language=en_US).
4. To delete cached API response records, follow these steps:
    1. In the App Launcher, go to All Items and click **EUC Administration**.
    2. Under CAM Administration, click **Cache-related jobs**.
    3. Under **Delete Cached API Response**, click **Start**.
5. Go to **Vlocity CMT Administrator** and select **Cacheable API Jobs**.
    1. Run [Load API Metadata](https://help.salesforce.com/s/articleView?id=ind.comms_load_api_metadata.htm&language=en_US).
    2. Run [Populate API Cache](https://help.salesforce.com/s/articleView?id=ind.comms_populate_api_cache.htm&language=en_US). Select all the APIs and All Catalogs to run this job.

The product hierarchy and application cache are now refreshed with the latest data.

## Get Digital Experience Site URL

Get the URL of your community website for Customer Acquisition Management.

1. Go to **Setup**.
2. In the Quick Find box, search Sites and click **All Sites**.
3. Copy the URL next to **VEE Digital Sales**.
4. Paste the URL in a new tab on your browser to access your Digital Experience site.

## Publish the Digital Experience Site for Customer Acquistion Management

Publish the Digital Experience Site.

1. Go to Setup.
2. In the Quick Find box, search for All Sites.
3. In the All Sites window, click **Builder** next to **VEE Digital Sales**.
4. Click **Publish**.

The Digital Experience community site is published and accessible to site visitors.