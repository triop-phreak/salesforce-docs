---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9442149e9f4acdc9deb8bd59361bce08adb2eb8278ec5168e7b3c82cef731615
title: Turn On Knowledge Similarity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_similarity_turn_on.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_similarity_turn_on.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d1ed9aaea2dad3586202c8a58b9fbd1e03616bd12be30f5789edec06880c0c5
description: Turn on Knowledge Similarity and ground it on an Agentforce Data Library so that your authors can check for similar existing articles while they work.
products:
  - Service Cloud
release: "264"
---
# Turn On Knowledge Similarity

Turn on Knowledge Similarity and ground it on an Agentforce Data Library so that your authors can check for similar existing articles while they work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39168e56">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39168e56 ">To turn on Knowledge Similarity:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39168e56 ">
              <p>Knowledge User license </p>
              <p>AND</p>
              <p>Customize Application</p>
              <p>AND</p>
              <p>Data
                Cloud Architect</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Salesforce Knowledge</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure you’ve [set up an Agentforce Data Library in Data 360](https://help.salesforce.com/s/articleView?id=service.knowledge_similarity_configure_data360.htm&type=5&language=en_US) that indexes your knowledge articles.

1. From Setup, in the Quick Find box, enter AI Knowledge, and then select **AI Knowledge Settings**.
2. Turn on Knowledge Similarity.
3. Under Agentforce Data Library, select the data library to ground Knowledge Similarity on.
4. Save your changes.

After you save, your authors can check for similar articles when they create or view knowledge articles.