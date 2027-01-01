---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e7c25eb461ca7082dc93b8329dab5ba5131d40f468384b6a647505c18e45bbb
title: Send Data via Email to the Data Stream
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_adv_streams_refresh_send.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_adv_streams_refresh_send.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c0f91a7c5bb837a766cf7bdd3a413812e640f0768e47e2f2508e21531600300
description: This method allows you to send files via email to the data stream. Every data stream has its own unique email address and can accept attachments or files downloaded through links.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Send Data via Email to the Data Stream

This method allows you to send files via email to the data stream. Every data stream has its own unique email address and can accept attachments or files downloaded through links.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6495e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6495e38 ">To edit a data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6495e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

You typically use this method when a data stream is updated regularly. You can set up the automatic data stream update when creating a new data stream or within an existing data stream.

Available for TotalConnect data streams.

1. Navigate to the **Connect & Mix** tab.
2. Expand **Data Streams**, and then expand **Data Streams List**.
3. Select the data stream that you want to modify and click the pencil edit icon.
4. Click the pencil edit icon next to**Automate Data Refresh**.
5. Click **Copy Email Details**, and then click the copy icon next to the Email details.
    
    ![automate data refresh with email](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_streams_refresh_email.png)
6. To forward a file to a TotalConnect data stream via email, add it as an attachment to the email, or include a direct download link in the email’s body. If you’re using a link, make sure that it isn’t login-protected and that it allows for non-restricted downloads of the file you’re uploading.