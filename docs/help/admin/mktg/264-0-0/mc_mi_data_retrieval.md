---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e594eb95afbc6c3af91d0e8e9c4656fde61aff202d254e1ea35699e2876ba2cb
title: Automate Data Retrieval in Marketing Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_data_retrieval.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_data_retrieval.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d8510fb28bc503a50f9e75d41b87fd3c7d60fe366f7d3e0af718cb98546b3e8
description: Configure automated data retrieval for TotalConnect data pipelines to regularly import data from Amazon S3 or email sources into Marketing Intelligence.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Automate Data Retrieval in Marketing Intelligence

Configure automated data retrieval for TotalConnect data pipelines to regularly import data from Amazon S3 or email sources into Marketing Intelligence.

### Required Editions

Before you begin:

- To automate data retrieval using Amazon S3, ensure you have an existing S3 connection configured.
- To automate data retrieval using Email, an administrator must enable Automate Data Retrieval with Email on the Advanced Settings tab in Setup.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1488e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1488e78 ">To automate data retrieval in Marketing Intelligence:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1488e78 ">Marketing Intelligence Admin </td>

          </tr>
        </tbody>
      </table>

1. From Marketing Intelligence, go to the Data Management tab.
2. Under Data Pipelines, click the dropdown arrow and select **Automate Retrieval**.
3. Select a source and then click **Next**.
4. Configure your selected source.
    
    If you selected Amazon S3:
    
    1. Select a connection.
    2. Select the file type.
    3. (Optional) To import files from a specific folder in your S3 bucket, enter the folder path under Import from Directory.
    4. Click **Deploy**.
    
    If you selected Email:
    
    1. To restrict who can send data, define authorized senders and domains. Leave blank to accept data from any source.
    2. Click **Deploy**.
        
        After deployment, a unique email address is generated for receiving data files.
    3. To view the email address, in the pipeline list click the dropdown arrow and select **View Email Address**, or open the pipeline record page and view the Email field.