---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc39b2d12bbbfebcb387b182f668a8d38c77aa6379a1393eb0440fe0535c45dd
title: Download and Deploy Enterprise Sales Management Datapacks (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_download_and_migrate_enterprise_sales_management_datapacks_to_a_summer_23_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_download_and_migrate_enterprise_sales_management_datapacks_to_a_summer_23_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df60dbbc781e281be6cd6ccd58071b303d3ce8621bd02ff677ecd9feeda3e4f8
description: Enterprise Sales Management components are available to you as static resources in your Salesforce org and in the Communications Cloud GitHub repo. To use these components, download and then deploy them into your org.
products:
  - Communications
release: "264"
---
# Download and Deploy Enterprise Sales Management Datapacks (Managed Package)

Enterprise Sales Management components are available to you as static resources in your Salesforce org and in the Communications Cloud GitHub repo. To use these components, download and then deploy them into your org.

Deploy Enterprise Sales Management datapacks by downloading the static resource zip files available in your org, and then deploy these datapacks to your org with IDX Workbench.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

Then configure additional components that are available in the Industries Communications GitHub repo.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note Before you begin, ensure that you have already installed the Salesforce Industries Communications, Media, and Energy & Utilities (CME) managed package. For more information, see the [CME Managed Package Installation Guide](https://help.salesforce.com/s/articleView?id=ind.comms_cme_install_managed_package.htm&type=5&language=en_US).

To deploy Enterprise Sales Management datapacks and components, complete each of these required steps in sequence:

- **[Prepare Your Org for Datapack Deployment](https://help.salesforce.com/s/articleView?id=ind.comms_download_and_migrate_enterprise_sales_management_datapacks_to_a_summer_23_org.htm&release=264.0.0&type=5)**  
    Correctly configure the Remote Site settings of your org if you haven't already configured them.
- **[Download the Enterprise Sales Management Datapacks](https://help.salesforce.com/s/articleView?id=ind.comms_download_and_migrate_enterprise_sales_management_datapacks_to_a_summer_23_org.htm&release=264.0.0&type=5)**  
    Download Enterprise Sales Management datapacks as static resources from your Salesforce org that has ​the Salesforce Industries Communications, Media, and Energy & Utilities managed package installed.
- **[Deploy Enterprise Sales Management Datapacks](https://help.salesforce.com/s/articleView?id=ind.comms_download_and_migrate_enterprise_sales_management_datapacks_to_a_summer_23_org.htm&release=264.0.0&type=5)**  
    After you download the Enterprise Sales Management datapacks, deploy them to your target org using IDX Workbench.
- **[Component Configuration from the CME Managed Package and GitHub Repository](https://help.salesforce.com/s/articleView?id=ind.comms_download_and_migrate_enterprise_sales_management_datapacks_to_a_summer_23_org.htm&release=264.0.0&type=5)**  
    Some Enterprise Sales Management components are provided in the Salesforce Industries Communications Cloud GitHub repository.
- **[Troubleshoot Datapack Deployment Issues](https://help.salesforce.com/s/articleView?id=ind.comms_download_and_migrate_enterprise_sales_management_datapacks_to_a_summer_23_org.htm&release=264.0.0&type=5)**  
    Troubleshoot issues that can occur when you deploy Enterprise Sales Management datapacks to your org.

## Prepare Your Org for Datapack Deployment

Correctly configure the Remote Site settings of your org if you haven't already configured them.

Add the necessary URLs for Lightning Web Components (LWCs).

1. From the App Launcher, find and select **OmniStudio FlexCards**.
2. If a **Warnings** icon appears, click the icon, and then copy the two URLs from the Warnings window.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note If a warnings icon doesn't appear, skip the remaining steps.
3. From Setup, in the Quick Find box, enter Remote Site Settings, and then select **Remote Site Settings**.
4. Click **New Remote Site** and individually create these LWC remote sites with the URLs that you copied:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                  <colgroup>
                    <col style="width:50%">
                    <col style="width:50%">
                  </colgroup>
                  <thead class="slds-text-title_caps ">
                    <tr class="">
                      <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d93623e195">
                        <strong>Remote Site Name</strong>
                      </th>
                      <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d93623e201">
                        <strong>Remote Site URL</strong>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="">
                      <td data-label="Remote Site Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93623e195 ">LWC 1</td>

                      <td data-label="Remote Site URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d93623e201 ">
                        <p>
                          <code>https://my-domain-name--vlocity-cmt.visualforce.com</code>
                        </p>
                        <p style="margin-bottom:0;">Example: https://core-web-82002--vlocity-cmt.visualforce.com</p>
                      </td>

                    </tr>
                    <tr class="">
                      <td data-label="Remote Site Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d93623e195 ">LWC 2</td>

                      <td data-label="Remote Site URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d93623e201 ">
                        <p>
                          <code>https://my-domain-name.lightning.force.com</code>
                        </p>
                        <p style="margin-bottom:0;">Example: https://core-web-82002.lightning.force.com</p>
                      </td>

                    </tr>
                  </tbody>
                </table>
5. Save your changes.

## Download the Enterprise Sales Management Datapacks

Download Enterprise Sales Management datapacks as static resources from your Salesforce org that has ​the Salesforce Industries Communications, Media, and Energy & Utilities managed package installed.

1. From Setup, in the Quick Find box, enter Static, and then select **Static Resources**.
2. Select each of these static resources, and then click **View file** to download them:
    
    - ESM\_vlocity\_datapacks
    - ESM\_sfdx\_datapacks
    - ESM\_omni\_datapacks (if you're migrating the datapacks to a Standard Omnistudio Runtime org)
3. Download [ContentVersion\_part1.zip](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/ContentVersion_part1.zip) and [ContentVersion\_part2.zip](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/ContentVersion_part2.zip).
4. To download datapacks to set up a Summer '23 or Winter '24 demo org with demo products, download [ESM\_demo\_datapacks.zip.](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/ESM_demo_datapacks.zip) To download datapacks to set up a Spring '24 or later demo org with demo products, download [ESM\_demo\_datapacks\_for\_Spring '24\_or\_later](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/ESM_demo_datapacks_for_spring_24_or_later.zip).
5. Create a folder on your computer with the name IDX\_Workbench.
6. Extract ESM\_vlocity\_datapacks.zip, and then copy the vlocity folder from it in to the IDX\_Workbench folder.
7. Extract ESM\_sfdx\_datapacks.zip, and then copy the salesforce\_sfdx folder from it in to the IDX\_Workbench folder.
8. Extract ESM\_omni\_datapacks.zip if you're migrating the datapacks to a Standard Omnistudio Runtime org and then perform these actions:
    1. Copy the DefaultOrderESMRecordPage.flexipage-meta.xml file from ESM\_omni\_datapacks/salesforce\_sfdx/main/default/flexipages/ in to the IDX\_Workbench/salesforce\_sfdx/main/default/flexipages/ folder.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
        
        Note If you're prompted to replace the existing file, then replace it with the new file.
    2. Copy the experiences folder from ESM\_omni\_datapacks/salesforce\_sfdx/main/default/ in to the IDX\_Workbench/salesforce\_sfdx/main/default/ folder.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
        
        Note If you're prompted to replace the existing file, then replace it with the new file.
9. Create a ContentVersion folder and extract ContentVersion\_part1.zip and ContentVersion\_part1.zip in the folder. Copy the ContentVersion folder to the IDX\_Workbench/vlocity folder.
10. If you downloaded ESM\_demo\_datapacks.zip, then extract it and then copy all folders from it in to the IDX\_Workbench/vlocity folder.
11. In the IDX\_Workbench folder, create a text file called sfdx-project.json, add this code, and save the file:
    
    ```json
    {
        "packageDirectories": [
            {
                "path": "salesforce_sfdx",
                "default": true
            }
        ],
        "namespace": "",
        "sfdcLoginUrl": "https://login.salesforce.com",
        "sourceApiVersion": "50.0"
    }
    ```

## Deploy Enterprise Sales Management Datapacks

After you download the Enterprise Sales Management datapacks, deploy them to your target org using IDX Workbench.

Before you begin, download and install the Alpha version of IDX Workbench:

[IDX Workbench Alpha](http://vlocity.s3-website-us-east-1.amazonaws.com/electron/index-alpha.html)

[Install IDX Workbench](https://help.salesforce.com/s/articleView?id=xcloud.os_install_idx_workbench.htm&language=en_US)

Next, follow these instructions to deploy the ESM datapacks.

1. Rename all Vlocity cards as FlexCards if you’re migrating the datapacks to a Standard Omnistudio Runtime org:
    1. Open the Terminal application from your system's applications menu.
    2. Go to the IDX\_Workbench folder.
    3. Run the `mv vlocity/VlocityCard vlocity/FlexCard` command.
    4. In the IDX\_Workbench folder, create an updateFlexCard.sh file with a copy of this script:
        
        ```
        cd vlocity/FlexCard
        sed -i -e 's/"VlocityRecordSObjectType": "%vlocity_namespace%__VlocityCard__c"/"VlocityRecordSObjectType": "OmniUiCard"/g' **/*.json
        sed -i -e 's/"VlocityRecordSourceKey": "%vlocity_namespace%__VlocityCard__c/"VlocityRecordSourceKey": "OmniUiCard/g' **/*.json
        sed -i -e 's/"%vlocity_namespace%__Version__c"/"VersionNumber"/g' **/*.json
        sed -i -e 's/"%vlocity_namespace%__Definition__c"/"PropertySetConfig"/g' **/*.json
        sed -i -e 's/"%vlocity_namespace%__Description__c"/"Description"/g' **/*.json
        sed -i -e 's/"%vlocity_namespace%__IsChildCard__c": true/"OmniUiCardType": "Child"/g' **/*.json
        sed -i -e 's/"%vlocity_namespace%__GlobalKey__c"/"OmniUiCardKey"/g' **/*.json
        sed -i -e 's/"%vlocity_namespace%__Author__c"/"AuthorName"/g' **/*.json
        sed -i -e 's/"%vlocity_namespace%__Styles__c"/"StylingConfiguration"/g' **/*.json
        sed -i -e 's/"%vlocity_namespace%__SampleData__c"/"SampleDataSourceResponse"/g' **/*.json
        sed -i -e 's/"%vlocity_namespace%__Datasource__c"/"DataSourceConfig"/g' **/*.json
        rm **/*.json-e
        ```
    5. Open the IDX\_Workspace folder in the Terminal or Command Prompt on your computer, and then run the `sh updateFlexCard.sh` command.
        
        If you get a permission error when you run this command, run the `$ sudo sh updateFlexCard.sh` script as a superuser.
    6. Set up Salesforce DX CLI and authorize the your org with Salesforce CLI.
        
        See [https://github.com/vlocityinc/vlocity\_build#getting-started](https://github.com/vlocityinc/vlocity_build#getting-started).
    7. Install IDX Build Tool by running the `npm install --global vlocity` command.
        
        See [https://github.com/vlocityinc/vlocity\_build#install-or-update-vlocity-build-through-npm.](https://github.com/vlocityinc/vlocity_build#install-or-update-vlocity-build-through-npm)
    8. Create a Platform.yaml file in the folder where the vlocity folder is available, and add `projectPath: vlocity` as the content of the file. After extracting the data packs (Data Mappers, FlexCards, Integration Procedures, and OmniScripts) and creating the yaml file, your IDX workspace looks like this:![IDX Workspace folders](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/esm_osrt_idx.jpg)
    9. To check the exported data for potential issues, run `vlocity -sfdx.username source_org@vlocity.com -job Platform.yaml validateLocalData`:
        
        This command gives a summary of the duplicate and missing global keys. Use the `--fixLocalGlobalKeys` argument to automatically add the missing keys and to remove the duplicate keys. However, it's better to fix the data in the org itself.
2. Open the IDX application.
3. To configure the IDX workspace, click the configure ![Configure icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/idx_edit_esm.png) icon in IDX.
4. On the Configure Workspace window, from the Repository list, select **New Repository**.
5. On the New Repository window, click **Choose**, and select the IDX\_Workbench folder (where your local repository is cloned).
    
    Name is automatically set to the folder name, but you can modify it as needed.
6. Select your new repository as the source and the org where you're deploying the components as the target.
    
    If the org isn't available, select **New Environment**, and log in to your target org.
7. Under Projects, click **New Project**, and then enter a name for your project.
8. Select all items from the Vlocity Types list.
9. Select these options from the Salesforce Types list:
    
    - CustomApplication
    - ApexClass
    - CustomMetadata
    - FlexiPage
    - CustomField
    - RemoteSiteSetting
10. Click **Fetch DataPacks**.
11. Select all components in the All datapacks section, and move them to the Selected datapacks section.
    
    ![Selected datapacks with the Project](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/esm_datapacks_summer_23.png)
12. Save your changes.
13. On the Configure Workspace window, click **Save**.
14. After all components are refreshed, select all components, and click **Action**.
15. Under Action, click **Migrate with Dependencies**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note If the migration procedure fails to move any components, select the failed components, and then click **Migrate with Dependencies**.
16. If you plan to use the ESS portal, migrate additional components specific to the Enterprise Self-Service (ESS) portal. Download [this XML file](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/Enterprise_self_service_community_package.xml) to migrate community-specific components including email templates, custom labels, Apex pages, and so on, by using the [Ant Migration Tool](https://developer.salesforce.com/docs/atlas.en-us.daas.meta/daas/meta_development.htm).

## Component Configuration from the CME Managed Package and GitHub Repository

Some Enterprise Sales Management components are provided in the Salesforce Industries Communications Cloud GitHub repository.

The repository is available at [Communications Cloud GitHub repository](https://github.com/salesforce-industries-process-library/communications-cloud)

Here are the necessary updates for default and custom implementations.

- The B2BCmexSiteAuthVFController class of the password reset page on the Enterprise Self-Service portal is provided within the Salesforce Industries Communications, Media, and Energy (CME) package.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:50%">
                <col style="width:50%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d93623e881">Scenario</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d93623e884">Updates Needed</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d93623e881 ">You want to use the default configuration.</td>

                  <td data-label="Updates Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93623e884 ">Ensure that the controller attribute of the
                    B2BCMEX_ESM_SelfService_ResetPassword.page Visualforce page has the
                    <code>vlocity_cmt.</code> namespace. For example,
                    <code>controller="vlocity_cmt.B2BCmexSiteAuthVFController" </code>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d93623e881 ">You don't want to use the default configuration.</td>

                  <td data-label="Updates Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93623e884 ">
                    <p>Ensure that the controller attribute of the
                      B2BCMEX_ESM_SelfService_ResetPassword.page Visualforce page doesn't have the
                      <code>vlocity_cmt.</code> namespace.
                    </p>
                    <p style="margin-bottom:0;">To customize the implementation,
                      create a class with your custom logic for resetting passwords, and then update
                      the controller attribute of this page with the name of your custom file. For
                      example, <code>controller="CustomClassName"</code>.</p>
                  </td>

                </tr>
              </tbody>
            </table>
- The ESMCustomMatrixEligibilityImpl class of the product eligibility feature is provided within the Salesforce Industries Communications, Media, and Energy (CME) package.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:50%">
                <col style="width:50%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d93623e943">Scenario</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d93623e946">Updates Needed</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d93623e943 ">You want to use the default configuration create and enable context rules for
                    products on quote members with required datapacks downloaded from the
                    Communications-Cloud GitHub repository. For more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.create_and_enable_context_rules_for_products_on_quote_members_in_enterprise_sales_management.htm&amp;language=en_US&amp;type=5" target="_blank">Create and Enable Context Rules for Products on Quote
                      Members</a>.</td>

                  <td data-label="Updates Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93623e946 "><a name="comms_configuration_required_for_components_now_provided_in_the_managed_package_and_communications-cloud_github_repository__ul_hhc_1gb_wbc"><!-- --></a>
                    <ul id="comms_configuration_required_for_components_now_provided_in_the_managed_package_and_communications-cloud_github_repository__ul_hhc_1gb_wbc">
                      <li>
                        <p>Update the <code>ClassName</code> attribute of the
                          <code>B2B_MatrixEligibility</code> function definition with the
                          <code>vlocity_cmt.</code> namespace:
                        </p>
                        <a name="comms_configuration_required_for_components_now_provided_in_the_managed_package_and_communications-cloud_github_repository__ol_ihc_1gb_wbc"><!-- --></a>
                        <ol id="comms_configuration_required_for_components_now_provided_in_the_managed_package_and_communications-cloud_github_repository__ol_ihc_1gb_wbc">
                          <li>
                            <p>From Setup, in the Quick Find box, enter <kbd>Custom Metadata
                                Types</kbd>, and then select <strong class="uicontrol">Custom Metadata
                                Types</strong>.</p>
                          </li>

                          <li>
                            <p>Click <strong class="uicontrol">Manage Records for Function
                                Definition</strong>.</p>
                          </li>

                          <li>
                            <p>Edit the B2B_MatrixEligibility function definition by updating its
                              <code>ClassName</code> from
                              <code>ESMCustomMatrixEligibilityImpl</code> to
                              <code>vlocity_cmt.ESMCustomMatrixEligibilityImpl</code>.
                            </p>
                          </li>

                        </ol>
                      </li>

                      <li>
                        <p>Similarly, update the <code>ClassName</code> attribute of the
                          <code>CONTAINSANY</code> function definition with the
                          <code>vlocity_cmt.</code> namespace.
                        </p>
                      </li>

                      <li>
                        <p>If you're using an expression with the
                          <code>ESMCustomMatrixEligibilityImpl</code> file in the
                          <code>ProductEligibilityMatrix</code> Vlocity Calculation Matrix, then
                          update the name of the file with the <code>vlocity_cmt.</code>
                          namespace. For example,
                          <code>FUNCTION('vlocity_cmt.ESMCustomMatrixEligibilityImpl',
                          'containsAny', City, 'Surat')</code>.
                        </p>
                      </li>

                    </ul>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d93623e943 ">You don't want to use the default configuration to create and enable context
                    rules for products on quote members with required datapacks downloaded from the
                    Communications-Cloud GitHub repository. For more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.create_and_enable_context_rules_for_products_on_quote_members_in_enterprise_sales_management.htm&amp;language=en_US&amp;type=5" target="_blank">Create and Enable Context Rules for Products on Quote
                      Members</a>.</td>

                  <td data-label="Updates Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93623e946 "><a name="comms_configuration_required_for_components_now_provided_in_the_managed_package_and_communications-cloud_github_repository__ul_jhc_1gb_wbc"><!-- --></a>
                    <ul id="comms_configuration_required_for_components_now_provided_in_the_managed_package_and_communications-cloud_github_repository__ul_jhc_1gb_wbc">
                      <li>
                        <p>Ensure that the <code>ClassName</code> attribute of
                          <code>B2B_MatrixEligibility</code> and <code>CONTAINSANY</code>
                          function definitions doesn't have the <code>vlocity_cmt.</code>
                          namespace.
                        </p>
                      </li>

                      <li>
                        <p> If you're using an expression with the
                          <code>ESMCustomMatrixEligibilityImpl</code> file in the
                          <code>ProductEligibilityMatrix</code> Vlocity Calculation Matrix, then
                          ensure that the name of the file doesn't have the
                          <code>vlocity_cmt.</code> namespace.
                        </p>
                      </li>

                      <li>
                        <p>To customize the implementation, create a class with your custom logic, and
                          then update the name of the file wherever it's used, without the
                          <code>vlocity_cmt.</code> namespace.
                        </p>
                        <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                          <div class="slds-media slds-media_responsive">
                            <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png" alt="Note"></span></div>
                            <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="comms_configuration_required_for_components_now_provided_in_the_managed_package_and_communications-cloud_github_repository__note_khc_1gb_wbc"><a name="comms_configuration_required_for_components_now_provided_in_the_managed_package_and_communications-cloud_github_repository__note_khc_1gb_wbc"><!-- --></a><span class="slds-text-title_caps">Note</span> Refer to the sample code of
                              <code>ESMCustomMatrixEligibilityImpl</code> (the default configuration
                              can differ). For more information, see <a href="https://github.com/salesforce-industries-process-library/communications-cloud" target="_blank">Communications-Cloud GitHub repository</a>.
                            </div>
                          </div>
                        </div>

                      </li>

                    </ul>
                  </td>

                </tr>
              </tbody>
            </table>
- The CustomPricingPlanStepImpl, PricingPlanHelper, and CpqNextPricingPlanHelper classes of the Set Pricing for Locations feature are available in the Communications-Cloud GitHub repository.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_important.png)
    
    Important
    
    It's essential to have a complete and up-to-date version of the CustomPricingPlanStepImpl Apex class to make sure that all Enterprise Sales Management (ESM) functionalities work correctly.
    
    If your org contains the CustomPricingPlanStepImpl class: Compare your existing class with the version in the ESM-managed repository. For full compatibility, add any methods that are missing from your class, such as `getRefreshOnlyPassedLineItems`, while keeping your custom logic intact.
    
    If your org doesn't contain the CustomPricingPlanStepImpl class: Add the class directly from the ESM-managed repository. This makes sure that you start with the correct and complete version required for all ESM features.
- The ESMSelfServiceCustomFunctions class is provided within the Salesforce Industries Communications, Media, and Energy (CME) package, and is not extensible. Add the `vlocity_cmt.` namespace to the name of the class in ESMSelfServiceGetAssetRefIdsFromAssetDetails and ESMSelfServiceGetChildrenAssetsIdsFromInput Data Mappers. These Data Mappers are provided as static resources in Spring '24 and later. For updated functionality, download the static resource files available in your org, and then migrate the datapacks to your org with IDX Workbench.

## Troubleshoot Datapack Deployment Issues

Troubleshoot issues that can occur when you deploy Enterprise Sales Management datapacks to your org.

1. If you can't migrate Vlocity and Salesforce components together, then migrate them separately.
    1. Migrate all Vlocity components.
    2. Migrate these Salesforce components:
        
        - CustomApplication
        - ApexClass
        - CustomMetadata
        - FlexiPage
        - CustomField
        - RemoteSiteSetting
2. If you see an error that states that the design time component information for the `c: cfESM_SubOrder_Wrapper` component couldn't be retrieved, then ensure that `ESM_SubOrder_Wrapper` is activated and select the checkboxes of these targets in Publish Options.
    
    - App Page
    - Home Page
    - Record Page ![Targets under Publish Options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/publish_options.jpg)
3. When using OmniStudio Standard Runtime, you can't remove quote members from custom groups. To fix this issue, perform these steps:
    1. From the App Launcher, find and select **OmniStudio Data Mappers**.
    2. Select the **RemoveQMsQuoteGroup** Data Mapper.
    3. Click the **Fields** tab.
    4. In the QG row, change the default value from '$Vlocity.NULL' to ''.
    5. Save your changes.
4. When using OmniStudio Standard Runtime, the Group link on the Summary tab is not operational. If you want to view group details, then select ViewBy from the dropdown menu on the Location or Subscriber tab, and then select a group.