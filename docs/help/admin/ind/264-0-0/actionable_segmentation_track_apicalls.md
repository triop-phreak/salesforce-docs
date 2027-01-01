---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 293d794ce684bfd5eb954a0b399e9738e297907a0e9f4fbc3f5c6eae578150d9
title: Track API Call Usage and License Validity for Queries for DataPipelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/actionable_segmentation_track_apicalls.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_track_apicalls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf8ef094d3307a36515da46cdd2ce5dd024c66db8bd15588a2df68207dfe0ef8
description: To ensure a smooth actionable list creation experience, monitor the Queries for DataPipelines API call usage and Query for Datapipelines User license validity on the Actionable Segmentation Settings page.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Track API Call Usage and License Validity for Queries for DataPipelines

To ensure a smooth actionable list creation experience, monitor the Queries for DataPipelines API call usage and Query for Datapipelines User license validity on the Actionable Segmentation Settings page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Clouds that have Industry Sales Excellence and Query for Datapipelines User licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11444e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11444e60 ">To track API Call Usage and the license validity for Queries for
              DataPipelines:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11444e60 ">
              <p>Actionable Segmentation Admin</p>
              <p>AND</p>
              <p>Use Data Pipelines Base</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Allow the
                user to run queries with the Analytics Query Service</p>
            </td>

          </tr>
        </tbody>
      </table>

When creating actionable lists, the Queries for DataPipelines service enables actionable list creators to retrieve records from the dataset through API calls. The Query for Datapipelines User license has a monthly limit of 2500 API calls. Track the API call usage statistics and upgrade the license if you require more API calls.

1. From Setup, in the Quick Find box, enter Actionable Segmentation, and then select **Actionable Segmentation Settings**.
2. Click **API Usage of Queries for DataPipelines**.
    
    The tracker shows the number of API calls used until now and the Query for Datapipelines User license validity in number of days.
3. Assess the API calls required, and if there’s a need of increased number of calls, contact your Salesforce Account Executive.