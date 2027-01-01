---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c463ce1587abf7898038fe7c3f96fd4efd8883ecdd1a53f6e64612963b33f8a
title: Deploy Expression Sets and Decision Matrices for Advertising Sales Management Upgrade
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_deploy_expression_sets_and_decision_matrices.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_deploy_expression_sets_and_decision_matrices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4f8864eeee0c0c6892f736ed52ae803051a3089303d7133b5373e6357fa0503
description: Manually download and deploy expression sets and decision matrices to your target org.
products:
  - Media
release: "264"
---
# Deploy Expression Sets and Decision Matrices for Advertising Sales Management Upgrade

Manually download and deploy expression sets and decision matrices to your target org.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: All Editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To access Media Cloud advanced features | MediaCloudPlus Runtime |

Before you begin:

- Download the Expression Set and Decision Matrix ZIP file. The link to the file is given in the table below.
- Download and expand the Decision Matrix CSV ZIP folder, to get the Decision Matrix CSV file. The link to the file is given in the table below. The CSV file has data rows for the sample data available in the org. You can update the rows according to the requirements in your target org.

This table contains the links to the Expression Sets and Decision Matrices ZIP folder and the Decision Matrix CSV ZIP folder for each release. Click the appropriate link to download the files for your version of Advertising Sales Management.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69017e146">Advertising Sales Management Release</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69017e149">Download Link</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Advertising Sales Management Release" class="slds-cell-wrap" style="vertical-align:top;" headers="d69017e146 ">Advertising Sales Management Winter '25</td>

            <td data-label="Download Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d69017e149 ">
              <p>
                <a href="https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000001cwyT/aHoN00OkahNLiL_029wploeTv5NLPb_21SXZf86I.FU" target="_blank">Advertising Sales Management Winter '25 Expression Sets and Decision Matrices ZIP folder</a>
              </p>
              <p>
                <a href="https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000001cwwr/WgLYJVadoHLdMBx6Zu.hzsXhpZW6DsVHtZE0fKBzH.A" target="_blank">Advertising Sales Management Winter '25 Decision Matrix CSV ZIP folder</a>
              </p>
              <p>If you're upgrading Advertising Sales Management from Summer '24 to Winter '25, delete all older expression sets and decision matrices from this file, and retain only the decision matrices and expression sets that are specific to this release.</p>
              <p>These decision matrices and expression sets are new in this release:</p><a name="media_asm_deploy_expression_sets_and_decision_matrices__ul_ibz_whc_4cc"><!-- --></a>
              <ul id="media_asm_deploy_expression_sets_and_decision_matrices__ul_ibz_whc_4cc">
                <li>
                  <p>AdSalesMultiMedia</p>
                </li>

                <li>
                  <p>MediaPlan_Configuration_Table_New_Quote</p>
                </li>

                <li>
                  <p>MediaPlan_Configuration_New_Quote</p>
                </li>

              </ul>
              <p>These decision matrices and expression sets have been updated in this release:</p>
              <ul>
                <li>
                  <p>MediaPlan_Grid_Configuration_Modified_Quote</p>
                </li>

                <li>
                  <p>MediaPlan_Grid_Configuration_Revised_Quote</p>
                </li>

                <li>
                  <p>MediaPlan_Grid_Configuration_Table_Revised_Quote</p>
                </li>

                <li>
                  <p>MediaPlan_Grid_Configuration_Table_Modified_Quote</p>
                </li>

              </ul>
              <p style="margin-bottom:0;">Redeploying updated expression sets and decision matrices could override any customizations you've made to these components in your org. To preserve your customizations, Salesforce recommends that you don't redeploy these components. Instead, manually add the new columns.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Advertising Sales Management Release" class="slds-cell-wrap" style="vertical-align:top;" headers="d69017e146 ">Advertising Sales Management Summer '24</td>

            <td data-label="Download Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d69017e149 ">
              <p>
                <a href="https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000001cWKr/yGdVKUYl9WY6RYvtZRh2kguvPicxSkO5nAWT.VI5OGw" target="_blank">Advertising Sales Management Summer '24 Expression Sets and Decision Matrices ZIP folder</a>
              </p>
              <p>
                <a href="https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000001M2Qn/jsjdxOxbh9FLKowodjG7_d_eyuAyRVgF.pcaZgcLzPc" target="_blank">Advertising Sales Management Summer '24 Decision Matrix CSV ZIP folder</a>
              </p>
              <p style="margin-bottom:0;">Delete all expression sets and decision matrices from this file except AdSalesNodeNameToEntity and AdSalesNodeNameToEntityMap.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Advertising Sales Management Release" class="slds-cell-wrap" style="vertical-align:top;" headers="d69017e146 ">Advertising Sales Management Spring '24</td>

            <td data-label="Download Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d69017e149 ">
              <p>
                <a href="https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000000eRUX/L5x_2jcNDvf4FmEriiiMiWwEjzZciy3oAmsZThBw1vY" target="_blank">Advertising Sales Management Spring '24 Expression Sets and Decision Matrices ZIP folder</a>
              </p>
              <p style="margin-bottom:0;">
                <a href="https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000000eRRJ/IYMvu1nXoEOjo4nQZGVtMiZ5_PwqPIjEyUB_pVn3AtA" target="_blank">Advertising Sales Management Spring '24 Decision Matrix CSV ZIP folder</a>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

Complete these steps to deploy expression sets and decision matrices in your target org.

1. Use Salesforce Workbench Application to deploy the Expression Sets and Decisions Matrices ZIP folder. Ensure that you've selected the **Ignore Warning**, **Rollback On Error**, and **Single Package** parameters. Select **None** for Testing, and click **Deploy**.
2. in your Advertising Sales Management org, go to the Decision Matrix to be updated, and open the latest Decision Matrix version under **Related**.
3. Click **Upload CSV File**, and select the Decision Matrix CSV file you'd downloaded.
4. Set the highest rank, and activate the Decision Matrix version.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note Similarly, set the highest rank for the expression set, and activate it.
5. In MediaPlan\_Grid\_Configuration\_New\_Quote expression set you've deployed, map the lookup table variables to a local resource list or list variables.
    1. From the App Launcher, find and select **Expression Sets**.
    2. Select the expression set, and open the latest version.
    3. For each lookup table within the expression set, click **Map Variable**.
        
        ![Expression sets Variable Mapping screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/resources/images/media_asm_expressionsets_variable_mapping.png)
    4. Define the variable mapping, and save your changes.