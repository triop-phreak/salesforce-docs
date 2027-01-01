---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61c339d0eb2bd506c5fe05f6b602d2d4388d4d340182e71903942641e128ea00
title: Connect the Personalization SFTP to Marketing Cloud for ETL Data Feeds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_etl_marketing_cloud_connect_sftp.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_marketing_cloud_connect_sftp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2184d7e33abab3b0d6cb1ff88f4cff33b3aadca800a5372821f34798bacfa3b1
description: In Engagement data extensions to Marketing Cloud Personalization.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Connect the Personalization SFTP to Marketing Cloud for ETL Data Feeds

In Engagement data extensions to Marketing Cloud Personalization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35975e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35975e38 ">To connect to Marketing Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35975e38 ">A role with Administrator permissions</td>

          </tr>
        </tbody>
      </table>

1. If you don’t already have an SFTP account, see [Create an SFTP Account](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_sftp_account_create.htm&release=264.0.0&type=5 "Send and receive data from an automated platform safely and securely using ETL Integration. After you create an SFTP account, add the credentials to your FTP client.").
2. In Marketing Cloud Engagement, hover over your name and click **Setup**.
3. From the **Administration** section of the main navigation, select **Data Management** | **File Locations**.
4. Click **Create**.
5. Enter the properties for the file location:
    
     
    | Property | Description |
    | --- | --- |
    | **Name** | Enter a name that includes the dataset and folder, such as Personalization Production Inbound. |
    | **External Key** | Leave this field blank. |
    | **Description** | Enter a description of the file location related to the dataset and folder. |
6. Select **External SFTP Site** from the **Location Type** dropdown and complete the following fields:
    
     
    | Field | Description |
    | --- | --- |
    | **URL** | Enter the SFTP URL in the following format: `FTP_DOMAIN_NAME/DATSET_NAME/inbound`, such as `sftp.germany-2.evergage.com/engage/inbound`. |
    | **FTP\_DOMAIN\_NAME** | Enter the host name of your Personalization SFTP server, such as `sftp.germany-2.evergage.com`. It appears in the last column of the SFTP user credentials CSV file. |
    | **DATASET\_NAME** | Enter the ID of the Personalization dataset that contains the segment you’re exporting, such as `engage`. |
    | **Port** | Enter `22`. |
    | **Username** | Copy and paste the SFTP username from the CSV file you downloaded when you created the SFTP account. |
    | **Auth Type** | Select **Password** from the dropdown. |
    | **Password** | Copy and paste the SFTP password from the CSV file you downloaded when you created the SFTP account. |
    | **Retype Password** | Copy and paste the SFTP password from the CSV file you downloaded when you created the SFTP account. |
7. Click **Save**.
8. Repeat this process for each dataset you have, such as Test Inbound and Production Inbound.