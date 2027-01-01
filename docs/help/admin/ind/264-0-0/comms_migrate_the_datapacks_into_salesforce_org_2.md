---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 245e934dc09e50976024c0a7bcad7ec822a65e0f44b562565f0b2455b6809bfd
title: Migrate the Datapacks into Salesforce Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_migrate_the_datapacks_into_salesforce_org_2.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_migrate_the_datapacks_into_salesforce_org_2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 810e3adebb755f62565c48c80ccae15ed50537386b3095967fade6489abbb4dd
description: For the third step to deploy the Industries CPQ in LWC, migrate the Industries CPQ files. This procedure converts the resources to FlexCards and uploads them to your Salesforce org.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Migrate the Datapacks into Salesforce Org

For the third step to deploy the Industries CPQ in LWC, migrate the Industries CPQ files. This procedure converts the resources to FlexCards and uploads them to your Salesforce org.

1. In IDX, click the configure icon ![The pencil icon to edit or configure](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/productconsole_editbutton.jpg) to configure the IDX workspace.
2. In Configure Workspace dialog, choose the source that's the same as your repository folder name.
3. From the **Target** list, click **New Environment** and log into your Salesforce org with Winter '22.
    
    ![Select New Project](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_install_workspace_new_project.png)
4. From the **Project** list, click **New Project**.
5. Enter a project name, and select **Vlocity Types: All** and **Salesforce Types: All**.
    
    ![Select All Items](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_install_new_project_dialog.png)
6. Click **Fetch Datapacks**.
    
    These items are shown in IDX Workbench.
    
    - Data Mapper
    - IntegrationProcedure
    - OmniScript
    - VlocityCard
    - Applications
    - Flexipages
    - webLinks
7. Migrate the Data Mapper and IntegrationProcedure components.
    
    - In the All DataPacks list, select **Data Mapper** and **IntegrationProcedure**, move them to the Selected Datapacks list, and click **Save**.
    - Click **Save** again.
        
        It can take a few minutes to move the datapacks.
    - In the main IDX window, select **All changed items**.
        
        ![Select All Changes Items](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_idx_all_changed_items.png)
    - From the **Actions** menu, select **Migrate with Dependencies**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
        
        Note
        
        Don’t close IDX because it can take time to migrate and compile all of the FlexCards.
        
        ![Migrate with Dependencies](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq__lwc__install__migrate__depend2.png)
        
        The migration starts. When it completes, the results appear.
    - If components migrate successfully, go to step 8.
        
        If the migration fails to move a few artifacts, choose the ones that failed, and click **Migrate with Dependencies** again.
    - Check that you’ve correctly configured the Remote Site settings of your Organization.
        
        If not done correctly, you'll see a Warning message after loading the Omnistudio FlexCards item from the App Launcher.
    - To fix the remote settings, click **Setup** ![Setup Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/setup_icon.png) and open Remote Site Settings.
    - Configure the following sites with the URLs for your org.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d361836e300">
                      <p style="margin-bottom:0;">Remote Site Name</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d361836e306">
                      <p style="margin-bottom:0;">Remote Site URL</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d361836e312">
                      <p style="margin-bottom:0;">Active</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Remote Site Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d361836e300 ">
                      <p style="margin-bottom:0;">EnableLWC1619850758586</p>
                    </td>

                    <td data-label="Remote Site URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d361836e306 ">
                      <p>https://<kbd>my-domain-name</kbd>--vlocity-cmt.visualforce.com

                      </p>
                      <p style="margin-bottom:0;">Example: https://core-web-82002--vlocity-cmt.visualforce.com</p>
                    </td>

                    <td data-label="Active" class="slds-cell-wrap" style="vertical-align:top;" headers="d361836e312 ">
                      <p style="margin-bottom:0;">True</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Remote Site Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d361836e300 ">
                      <p style="margin-bottom:0;">EnableLWC1630514473285</p>
                    </td>

                    <td data-label="Remote Site URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d361836e306 ">
                      <p>https://<kbd>my-domain-name</kbd>.lightning.force.com

                      </p>
                      <p style="margin-bottom:0;">Example: https://core-web-82002.lightning.force.com</p>
                    </td>

                    <td data-label="Active" class="slds-cell-wrap" style="vertical-align:top;" headers="d361836e312 ">
                      <p style="margin-bottom:0;">True</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Remote Site Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d361836e300 ">
                      <p style="margin-bottom:0;">EnableLWCPreview1630514473285</p>
                    </td>

                    <td data-label="Remote Site URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d361836e306 ">
                      <p>https://<kbd>my-domain-name</kbd>.vlocity-cmt.<kbd>instance</kbd>.visual.force.com

                      </p>
                      <p style="margin-bottom:0;">Example: https://core-web-82002--vlocity-cmt.na162.visual.force.com</p>
                    </td>

                    <td data-label="Active" class="slds-cell-wrap" style="vertical-align:top;" headers="d361836e312 ">
                      <p style="margin-bottom:0;">True</p>
                    </td>

                  </tr>
                </tbody>
              </table>
8. Migrate the Omniscript and VlocityCard components.
    
    - From the Configure Workspace window, click the pencil icon for Project.
        
        ![The highlighted pencil icon for the Project field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_install_edit_project.png)
    - In the Selected Datapacks list, select **Data Mapper** and **IntegrationProcedure**, and move them to the All DataPacks list on the left.
    - In the All DataPacks list, select **OmniScript** and **VlocityCard**, move them to the Selected Datapacks list, and click **Save**.
    - Click **Save** again.
        
        It can take a few minutes to move the datapacks.
    - In the main IDX window, select **OmniScript** and **VlocityCard**.
    - From the **Actions** menu, select **Migrate with Dependencies**.
        
        Don’t close IDX because it can take time to migrate and compile all of the FlexCards. It can appear that nothing is happening, but IDX is migrating the components.
    - To check the migration progress, select **Debug > Open Logs**.
        
        ![Open Logs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_install_log_progress.png)
    - When the migration is complete, select all failed components, and select **Actions > Migrate with Dependencies**.
        
        If components fail with the message "errorCode":"AURA\_COMPILE\_ERROR," some FlexCards didn't migrate or activate successfully. FlexCards have a hierarchical structure. The migration can fail because some FlexCard components depend on others that didn't migrate or activate successfully.
        
        In these cases, select the failed components, and select **Actions > Migrate with Dependencies** again.
    - If components continue to fail migration, continue to select and migrate the failed components.
    - As an alternative solution, migrate again all the OmniScript and VlocityCard components.
    - To see all these items, change the filter conditions for the section, and deselect **New Items** and **Changed Items**.
        
        All the items for OmniScript and for VlocityCard are visible.
        
        ![Filter by Change Type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_install_change_type_filter.png)
    - In the All DataPacks list, select **OmniScript** and **VlocityCard**, and select **Actions > Migrate with Dependencies** again.
9. Migrate the Applications, flexipages, and webLinks components.
    
    - From IDX Workbench, click the pencil icon to open the Configure Workspace Window.
    - From the Configure Workspace window, click the pencil icon for Project.
        
        ![The highlighted pencil icon for the Project field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_install_edit_project.png)
    - In the Selected Datapacks list, select **OmniScript** and **VlocityCard**, and move them to the All DataPacks list on the left.
    - In the All DataPacks list, select **Applications**, **flexipages**, and **weblinks**, move them to the Selected Datapacks list, and click **Save**.
    - Click **Save** again.
        
        It can take a few minutes to move the datapacks.
        
        After the components are migrated, IDX Workbench exposes them: applications, flexipages, and weblinks records show a plus ![A green circle with a plus sign.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/idx_plus_icon.png) symbol.
    - Select **All Change Items** and then **Actions > Migrate with Dependencies**.
        
        After a few minutes, IDX Workbench shows that items are migrated.
        
        ![Migrated Items](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_install_migrated_changed_items.png)
10. If **Industries CPQ** isn't visible in the App Launcher after the migration, change the app's visibility.
    
    - From Setup, go to **Profiles**, and open a profile to give access to Industries CPQ to.
    - Search for Industries CPQ, and select **Visible**.
        
        ![Select Visible](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_install_cpq_visibility.png)
    - Click **Save**.