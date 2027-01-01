---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dfd8f63ced9d861e69d190b6232be02e1c99f8b233febf22a797bb325b6c4c3f
title: Sprout Social API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_sprout_social.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_sprout_social.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b280220a2afe050cdb2d93b71a48b1e9bac6fbab6c67eb4f80815d38f30fca2a
description: With the Sprout connector you can pull analytics of owned social profiles you’ve integrated with Sprout. Profile-level data is shown in PST and Post-level data is shown according to the social channels own timezone. Sprout Social is a social channel connector and the data stream type is social objects and Lifetime.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Sprout Social API Connector

With the Sprout connector you can pull analytics of owned social profiles you’ve integrated with Sprout. Profile-level data is shown in PST and Post-level data is shown according to the social channels own timezone. Sprout Social is a social channel connector and the data stream type is social objects and Lifetime.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25602e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25602e38 ">To create an API data stream:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25602e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

To create a Sprout Social API data stream, you need:

- Provisioned Sprout account for API use.
- Access token— found in the sprout account settings dialog.

1. On the **Import** tab, expand **Data Streams**.
2. Click **Add New**.
3. Select **Sprout Social**.
4. To add a new data source authentication, click Add New and enter your API key.
5. Set the duration for the initial data fetch.
6. To change the mapping, click Mapping. You can also access mapping by clicking Map to Model at the bottom of the Create New Stream page.
7. To define advanced settings for the data stream, at the bottom of the Create New Stream page, click **Advanced Settings**.
8. Click **Create**.
9. Quality check your data.
    
    - Create a report in Sprout Social for the selected date range.
    - Process the relevant data stream in Marketing Cloud Intelligence Data Pipelines filtered to the same date range.
    - Create an identical report or pivot table in Marketing Cloud Intelligence Data Pipelines with the same date range, dimensions, and measurements.
    - Compare and make sure that the measurement totals are aligned.