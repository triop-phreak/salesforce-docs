---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d98dec69f8edb3bada1c5e16d9eec4db8bed65e9273497ec7951ea2e0503aff
title: Set Up Age and Gender Breakdowns for Reach in Facebook Ads Custom Data Streams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_fbcustom_mapping_reach_age_gender.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_fbcustom_mapping_reach_age_gender.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c51b0585d5f0d1003a20d1e3f9528a7731fb42637053c660731dcf1d3a2561d
description: To retrieve Age and Gender breakdowns properly for reach data streams you must add a formula in the mapping.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Set Up Age and Gender Breakdowns for Reach in Facebook Ads Custom Data Streams

To retrieve Age and Gender breakdowns properly for reach data streams you must add a formula in the mapping.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31912e40">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31912e40 ">To create and edit an API data stream:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31912e40 ">Admin</td>

        </tr>
      </tbody>
    </table>

1. In the Import tab, select your Facebook Ads custom data stream.
2. On the Mapping page, click Strategy key or Exchange key.
    
    Make sure the keys are not being used elsewhere in your setup.
3. Click the Add Formula icon, and enter: `csv['fb.age']+csv['fb.gender']`
4. Click **Save**.
5. To map **Age**, select a key custom attribute, click the Add formula icon and enter: `csv['fb.age']`.
6. Click **Save**.
7. To map **Gender**, select a key custom attribute, click the Add formula icon and enter: `csv['fb.gender']`
8. Click **Save**.