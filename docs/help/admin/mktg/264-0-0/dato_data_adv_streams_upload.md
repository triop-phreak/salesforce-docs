---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55b4dadb6615fa3b1210ff6d733dba61ea22d2e47b605673e4491bd6dd74bbe3
title: Upload Files Using FTPS or SFTP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_adv_streams_upload.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_adv_streams_upload.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98b3f8a7093bf3f9f1f1730311aaf1e00b35576c815c0d2e0145268be1d4717f
description: This method allows you to upload files into a TotalConnect data stream by using an FTPS or SFTP connection. Available for TotalConnect Data Streams
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Upload Files Using FTPS or SFTP

This method allows you to upload files into a TotalConnect data stream by using an FTPS or SFTP connection. Available for TotalConnect Data Streams

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99496e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99496e38 ">To edit a data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99496e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. Navigate to the **Connect & Mix** tab.
2. Expand **Data Streams**, and then expand **Data Streams List**.
3. Select the data stream that you want to modify.
4. At the top right-hand corner of the page, click **Automate Data Refresh**.
    
    ![Refresh data streams with ftp details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_streams_refresh_ftp.png)
    
    1. Click **Copy FTPS/SFTP Details**.
    2. Decide if you’re using FTPS or SFTP, and then add the unique details to the designated location in your external FTPS/FTPS service to send files to this data stream. Your data is refreshed every time a file is sent.
        
        If you’re using the same FTPS/SFTP client to send multiple files to multiple different data streams in the same workspace, it’s advisable to add a “$” and the data stream’s unique ID after the FTPS/SFTP user. For example, tgornenska@salesforce.com$123456. These additions ensure that your files are sent to the correct data stream in your workspace, because sometimes FTPS/SFTP clients cache your FTPS/SFTP username and password.