---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34d2ea110aebe1b025531df96762697c22f7a44ebd14008eedbd66801fdc7ac7
title: Connect the Personalization SFTP to Marketing Cloud Engagement for Segment Exports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_segment_sftp_load_marketing_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_sftp_load_marketing_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d9270a7981ab8aaf431d5f27db830b083e544ae8080cd08001434e06657f507
description: To receive Personalization segments, configure the Personalization SFTP in Marketing Cloud Engagement. You can create a file location and add your existing SFTP account details.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Connect the Personalization SFTP to Marketing Cloud Engagement for Segment Exports

To receive Personalization segments, configure the Personalization SFTP in Marketing Cloud Engagement. You can create a file location and add your existing SFTP account details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38157e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38157e38 ">To connect to Marketing Cloud Engagement:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38157e38 ">A role with Administrator permissions</td>

          </tr>
        </tbody>
      </table>

1. In Engagement, hover over your name and click **Setup**.
2. In the main navigation, under Administration, select **Data Management** | **File Locations**.
3. Click **Create**.
4. Enter the properties for the file location.
    
     
    | Property | Description |
    | --- | --- |
    | **Name** | Enter a name that includes the dataset and folder, such as Personalization Production Outbound. |
    | **External Key** | Leave this field blank. |
    | **Description** | Enter a description of the file location related to the dataset and folder. |
5. From the Location Type dropdown, select **External SFTP Site** and enter information for these fields.
    
     
    | Field | Description |
    | --- | --- |
    | **URL** | Enter the SFTP URL in this format: FTP\_DOMAIN\_NAME/DATASET\_NAME/outbound, such as sftp.germany-2.evergage.com/engage/outbound. |
    | **FTP\_DOMAIN\_NAME** | Enter the host name of your Personalization SFTP server, such as, sftp.germany-2.evergage.com. It appears in the last column of the SFTP user credentials .csv file. |
    | **DATASET\_NAME** | Enter the case-sensitive ID of the Personalization dataset that contains the segment you’re exporting, such as engage. |
    | **Port** | Enter 22. |
    | **Username** | Copy and paste the SFTP username from the .csv file you downloaded when you created the SFTP account. |
    | **Auth Type** | Select **Password** from the dropdown. |
    | **Password** | Copy and paste the SFTP password from the .csv file you downloaded when you created the SFTP account. |
    | **Retype Password** | Copy and paste the SFTP password from the .csv file you downloaded when you created the SFTP account. |
6. Click **Save**.
7. Repeat this process for each dataset that you have, such as Test Outbound and Production Outbound.