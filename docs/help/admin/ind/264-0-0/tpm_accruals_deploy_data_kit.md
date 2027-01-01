---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca62f68e90c9d2230e5af737badecd78c4ea7891ed1e5c303ce4ed396e346716
title: Deploy the TPM Accruals Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_accruals_deploy_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_accruals_deploy_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 113c2cdbeb7c70c7e72447be3196f304027c1b61fcfe3fd372082e792c7fcf88
description: Deploy the TPM accruals data kit to install the required data streams, models, and transformations in Data Cloud.
products:
  - Consumer Goods
release: "264"
---
# Deploy the TPM Accruals Data Kit

Deploy the TPM accruals data kit to install the required data streams, models, and transformations in Data Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Trade
                Promotion Management, Data Cloud, and CRM Analytics are enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52126e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52126e66 ">To deploy TPM Accruals data kit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52126e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

Complete these prerequisites before you proceed.

- Download and install Node.js from nodejs.org. To verify the installation, run node --version in your terminal.
- Install Salesforce CLI. To verify the installation, run sfdx --version in your terminal.
- Grant these permissions on the Data Cloud Salesforce Connector permission set. From Setup, enter Permission Sets in the Quick Find box, and then open Data Cloud Salesforce Connector.
    - Add Read and View All access at the object level for the source objects that the TPM CRM data streams read from. For the object list, see [Deployed Accrual Data Components](https://help.salesforce.com/s/articleView?id=ind.tpm_accrual_data_component_deploy.htm&release=264.0.0&type=5 "Use this reference to verify that your data streams, data lake objects, and data transformations are deployed successfully.").
    - Add Read access to all cgcloud fields on Account and Product, and to all fields of the cgcloud objects in the list.
    - For claim adjustments in accruals, add Read access on the **Original Payment** and **Adjustment Type** fields of the Claim object.
- Authenticate to a Salesforce org that has Data Cloud enabled. Run sfdx force:auth:web:login -a your-org-alias and set the SF\_ORG\_ALIAS environment variable to your org alias.
- The Accruals Engine is turned on in the Accruals setup page.
- To view the TPM-specific setup subsection, you need the TPM-specific accrual add-on license.
- Align your org alias with Salesforce org alias. Run export SF\_ORG\_ALIAS=your-org-alias.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)

Important Only the official TPM Accruals Data Kit supports the TPM Data Stream and TPM Data Connector. To set them up in a target org, deploy the official kit. You can’t include these components in a custom data kit.

1. From the Data Cloud Setup, in the Quick Find box, enter Feature Manager, and then select **Feature Manager**.
2. From go to Other Connectors and verify that TPM Data Connector is installed and active.
    
    The connector is automatically installed within 24 hours of pairing your org with CG Processing Services and having a Data 360 license.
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
        
        ```
        sf project deploy start --target-org <your-org-alias>
        ```
6. In your command-line interface, go to the /TPM/Accruals/Accruals Data Kit Deployment Scripts folder within the unzipped files.
7. Run the deployment script.
    
    ```
    node deploy-tpm-accruals.js
    ```
    
    The script uses the `SF_ORG_ALIAS` environment variable that you set earlier. Wait until the script finishes before you verify the deployment.
8. In Local Deployment History, verify that the Deployment Status for the 19 data streams, 3 data lake objects, and 4 data transformations is Successful. To verify the deployment status, use one of these methods.
    
    - From the UI: Go to Data Cloud Setup, select **Data Kits**, and then select **TPM Accruals**. In Local Deployment History, verify that the status is Successful.
    - From the database: In the Developer Console, run this query: select id, DeploymentStatus, ComponentName, DeploymentError, CreatedDate from DataKitDeploymentLog order by CreatedDate desc.
    
    For the list of data streams, data lake objects, and data transformations, see [Deployed Accrual Data Components](https://help.salesforce.com/s/articleView?id=ind.tpm_accrual_data_component_deploy.htm&release=264.0.0&type=5 "Use this reference to verify that your data streams, data lake objects, and data transformations are deployed successfully.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note If the script reports that another deployment of the kit is already running, wait until that deployment finishes, then run the script again. Don’t run the script repeatedly while a deployment is in progress.
9. Check the deployment status.
    
    - To check the deployment status from the UI, go to Data Cloud setup, find and select **Data Kit**, and click **TPM Accruals**.
    - To check the deployment status from the database, select ID, DeploymentStatus, ComponentName, DeploymentError, CreatedDate from DataKitDeploymentLog order by CreatedDate desc.
    
    19 data streams, 3 data lake objects, and 4 data transformations are deployed.
10. Schedule a recurring data transfer by running a schedulable Apex class from the Developer Console.
    
    1. In the Developer Console, open the Execute Anonymous window.
    2. To schedule a simple job, use the `System.schedule` method.
        
        This example code schedules a job named DataCloud to run at the 45th minute of every hour. It includes two data streams: `promotionmeasures` and `dailymeasurereal`. Modify the data stream names as needed.
        
        ```java
        
                          // Schedules the job to run at the 45th minute of every hour.
                          System.schedule('DataCloud', '0 45 * * * ?', 
                          new cgcloud.DataCloudExportScheduler(
                          new List<String>{'promotionmeasures','dailymeasurereal'}));
        ```
    3. To create a scheduled job with specific filters, use `DataCloudExportSchedulerBuilder`.
        
        This method allows you to specify which tables, sales orgs, measures, and accounts to include.
        
        ```java
        
                          // Define the tables to include in the transfer.
                          List<String> requestTables = new List<String>{
                          'promotionmeasures', 'dailymeasurereal', 'dailymeasureint', 'paymenttacticmeasures'
                          };
                          
                          // Build the scheduler request with filters.
                          DataCloudExportScheduler.DataCloudExportSchedulerBuilder schedulerBuilder = 
                          new DataCloudExportScheduler.DataCloudExportSchedulerBuilder();
                          
                          schedulerBuilder.withTables(requestTables)
                          .withIncludeSalesOrgs(new List<String>{ '0001', '0002' })
                          .withFilter(
                          new Map<String, Object>{
                          'measures' => new List<String>{ 'PPIV', 'PABV' },
                          'syncfromdate' => '2024-01-01',
                          'accounts' => new List<String>{ '001xx0000000001AAA', '001xx0000000002AAA' }
                          }
                          );
                          DataCloudExportScheduler scheduler = schedulerBuilder.build();
                          
                          // Schedule the job to run daily at 8:29 AM.
                          System.schedule('Export With All Filters', '0 29 8 * * ?', scheduler);
        ```
    
    To update the data kit after a package upgrade, see [Update the TPM Accruals Data Kit After a Package Upgrade](https://help.salesforce.com/s/articleView?id=ind.tpm_accruals_data_kit_update.htm&type=5&language=en_US).