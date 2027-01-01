---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03d4581498c56350d92ad79a0e32cbb3bfc47cd52d4e32b4904d5c3fdc2d5f22
title: Install the TPM Accrual Data Kit with Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_tpe_tab_next_accrual_data_kit_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_tpe_tab_next_accrual_data_kit_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ecff52d13d80e7892bfeaf09d321a55033c8e11d30adce382c9af6845acad05
description: Deploy the TPM Accrual Kit with Data Model Object mappings to connect your Trade Promotion Management data to Data 360.
products:
  - Consumer Goods
release: "264"
---
# Install the TPM Accrual Data Kit with Mappings

Deploy the TPM Accrual Kit with Data Model Object mappings to connect your Trade Promotion Management data to Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited Editions</strong> where Trade Promotion Management and Data 360 is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d24834e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24834e71 ">
              <p>To install the Trade Promotion Management Analytics app </p>
              <p style="margin-bottom:0;">(Permission Sets can be
                added during setup):</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24834e71 ">
              <p>Data Cloud Architect</p>
              <p>AND</p>
              <p>TPM Admin or equivalent permission
                set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Tableau Next Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24834e71 ">To use Trade Promotion Management Analytics App Assets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24834e71 ">
              <p>Data Cloud User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Tableau Next Limited Consumer</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24834e71 ">To deploy TPM Accruals data kit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24834e71 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

Complete these prerequisites before you proceed.

- Download and install Node.js from nodejs.org. To verify the installation, run node --version in your terminal.
- Install Salesforce CLI. To verify the installation, run sfdx --version in your terminal.
- Grant these permissions on the Data Cloud Salesforce Connector permission set. From Setup, enter Permission Sets in the Quick Find box, and then open Data Cloud Salesforce Connector.
    - Add Read and View All access at the object level for the source objects that the TPM CRM data streams read from. For the object list, see [Accrual Data Components for Trade Promotion Effectiveness](https://help.salesforce.com/s/articleView?id=ind.tpm_tpe_tab_next_accrual_data_component.htm&release=264.0.0&type=5 "Check the Deployment History tab against these components to confirm that your data streams, data lake objects, and data transformations deployed successfully.").
    - Add Read access to all cgcloud fields on Account and Product, and to all fields of the cgcloud objects in the list.
- Authenticate to a Salesforce org that has Data Cloud enabled. Run sfdx force:auth:web:login -a your-org-alias.
- Align your org alias with Salesforce org alias. Run export SF\_ORG\_ALIAS=your-org-alias.

1. From Data Cloud Setup, in the Quick Find box, enter Feature Manager, and then select **Feature Manager**.
2. From Setup, go to Other Connectors and verify that TPM Data Connector is installed and active.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note The connector is automatically installed within 24 hours of pairing your org with CG Processing Services and having a Data 360 license.
3. Download and unzip the add-on package.
    1. Switch back to the standard Salesforce Setup.
    2. From Setup, go to Static Resources.
    3. Search for and select **CGCloudAddons**.
    4. Click **View file** to download the CGCloudAddons static resource file.
    5. Unzip the downloaded file.
4. Prepare the data kit metadata.
    1. Go to the /TPM/Accruals/TPM Accruals Data Kit folder within the unzipped files.
    2. In this folder, perform a find-and-replace operation. Find all instances of the placeholder \_\_SF\_ORG\_ID\_\_ and replace them with your 15-digit Salesforce org ID.
5. Deploy the metadata by using the `Salesforce CLI`.
    1. In a terminal, go to the TPM Accruals Data Kit folder.
    2. Set the environment variable to your org alias.
    3. Run the command:
        
        ```java
        sf project deploy start --target-org <your-org-alias>
        ```
6. Open the /TPM/Accruals/DmoMappings folder within the unzipped files.
    
    This step maps the Data Lake Objects (DLOs) from the datakit to the standard Data Model Objects (DMOs) in Data 360.
7. Deploy the metadata by using the command.
    
    ```java
    sf project deploy start --target-org <your-org-alias>
    ```
8. In your command-line interface, go to the /TPM/Accruals/Accruals Data Kit Deployment Scripts folder within the unzipped files.
9. Run the deployment script.
    
    ```java
    node deploy-tpm-tpe.js
    ```
    
    The script uses the `SF_ORG_ALIAS` environment variable that you set earlier. Wait until the script finishes before you verify the deployment.
10. In Local Deployment History, verify that the Deployment Status for the data streams, data lake objects, and data transformations is Successful. To verify the deployment status, use one of these methods.
    
    - From the UI: Go to Data Cloud Setup, select **Data Kits**, and then select **TPM Accruals**. In Local Deployment History, verify that the status is Successful.
    - From the database: In the Developer Console, run this query: select id, DeploymentStatus, ComponentName, DeploymentError, CreatedDate from DataKitDeploymentLog order by CreatedDate desc.
    
    For the list of data streams, data lake objects, and data transformations, see [Accrual Data Components for Trade Promotion Effectiveness](https://help.salesforce.com/s/articleView?id=ind.tpm_tpe_tab_next_accrual_data_component.htm&release=264.0.0&type=5 "Check the Deployment History tab against these components to confirm that your data streams, data lake objects, and data transformations deployed successfully.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note If the script reports that another deployment of the kit is already running, wait until that deployment finishes, then run the script again. Don’t run the script repeatedly while a deployment is in progress.
    
    For other deployment failures, check the failed components and the DeploymentError message in the script output. After resolving the issue, rerun the script.

- **[Accrual Data Components for Trade Promotion Effectiveness](https://help.salesforce.com/s/articleView?id=ind.tpm_tpe_tab_next_accrual_data_component.htm&release=264.0.0&type=5)**  
    Check the Deployment History tab against these components to confirm that your data streams, data lake objects, and data transformations deployed successfully.