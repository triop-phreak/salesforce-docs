---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55be097a4d24b03d1f6680c5c7b48e5ec35cca9dca18e511daaf05c9df1fc7ea
title: Set Up Age and Gender Breakdowns for Reach in Facebook Ads Custom Data Streams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_fbcustom_mapping_reach_age_gender.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_fbcustom_mapping_reach_age_gender.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c81355d5236663c92573aa30c0fb82ff464b608b961820a85d52681d36c93f2
description: To retrieve Age and Gender breakdowns properly for reach data streams you must add a formula in the mapping.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Set Up Age and Gender Breakdowns for Reach in Facebook Ads Custom Data Streams

To retrieve Age and Gender breakdowns properly for reach data streams you must add a formula in the mapping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30672e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30672e38 ">To create and edit an API data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30672e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. In the Connect & Mix tab, select your Facebook Ads custom data stream.
2. On the Mapping page, click Strategy key or Exchange key.
    
    Make sure the keys are not being used elsewhere in your setup.
3. Click the Add Formula icon, and enter: `csv['fb.age']+csv['fb.gender']`
4. Click **Save**.
5. To map **Age**, select a key custom attribute, click the Add formula icon and enter: `csv['fb.age']`.
6. Click **Save**.
7. To map **Gender**, select a key custom attribute, click the Add formula icon and enter: `csv['fb.gender']`
8. Click **Save**.