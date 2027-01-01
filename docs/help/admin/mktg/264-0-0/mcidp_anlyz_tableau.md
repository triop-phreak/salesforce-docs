---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 991576d2bc767553b19d73bceddf63d0c2fd73c4af2c916b525016f114c555df
title: Connect MDP with Tableau
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_anlyz_tableau.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_anlyz_tableau.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffab4ff5fd1017bcf21c428914357be23ad909b8ff8ed1d4f3f06bbe5372dace
description: Connect Marketing Cloud Intelligence Data Pipelines with Tableau to easily query your data. With the MDP Tableau integration, you get harmonization capabilities with MDP’s ETL solution and Tableau’s advanced visualization tools.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Connect MDP with Tableau

Connect Marketing Cloud Intelligence Data Pipelines with Tableau to easily query your data. With the MDP Tableau integration, you get harmonization capabilities with MDP’s ETL solution and Tableau’s advanced visualization tools.

You can connect your data from MDP to Tableau in two ways:

- MDP integration with Tableau (push method)
- MDP connector in Tableau (pull method)

Here’s a comparison of the two methods looking at which features are available:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22852e41">Features</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22852e43">MDP Integration with Tableau</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22852e45">MDP Connector in Tableau</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d22852e41 ">Supported Tableau versions</td>
            <td data-label="MDP Integration with Tableau" class="slds-cell-wrap" style="vertical-align:top;" headers="d22852e43 ">
              <p>Tableau Server 2019.2 and later</p>
              <p>Tableau Online fully supported</p>
              <p style="margin-bottom:0;">Tableau Desktop 10.5 and later</p>
            </td>
            <td data-label="MDP Connector in Tableau" class="slds-cell-wrap" style="vertical-align:top;" headers="d22852e45 ">
              <p>Tableau Server 2020.3 and later</p>
              <p>Tableau Online fully supported</p>
              <p style="margin-bottom:0;">Tableau Desktop 2020.3 and later</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d22852e41 ">Managing exposure of Tableau views</td>
            <td data-label="MDP Integration with Tableau" class="slds-cell-wrap" style="vertical-align:top;" headers="d22852e43 ">Inside MDP, and you can define which views are sent to each location.</td>
            <td data-label="MDP Connector in Tableau" class="slds-cell-wrap" style="vertical-align:top;" headers="d22852e45 ">You can’t manage views because the token is at the workspace level. All views are
              available to all users in the workspace.</td>
          </tr>
          <tr class="">
            <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d22852e41 ">Configuration</td>
            <td data-label="MDP Integration with Tableau" class="slds-cell-wrap" style="vertical-align:top;" headers="d22852e43 ">Inside MDP you can define where and what to send to Tableau, which server you want to
              use, frequency, and so on.</td>
            <td data-label="MDP Connector in Tableau" class="slds-cell-wrap" style="vertical-align:top;" headers="d22852e45 ">All configuration is inside Tableau, except for view refresh configuration.</td>
          </tr>
          <tr class="">
            <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d22852e41 ">Field setup</td>
            <td data-label="MDP Integration with Tableau" class="slds-cell-wrap" style="vertical-align:top;" headers="d22852e43 ">Inside MDP by an admin.</td>
            <td data-label="MDP Connector in Tableau" class="slds-cell-wrap" style="vertical-align:top;" headers="d22852e45 ">Inside Tableau by a Tableau creator.</td>
          </tr>
        </tbody>
      </table>

Known Issues:

- To prevent data source failures, all Tableau reports have unique names.
- You can add or remove dimensions and measurements in reports that are part of an existing Tableau data source. However, changing names of dimensions and measurements that are part of a data source can cause processing failures.
- If your Tableau Server instance is protected for external applications, ask your team to allow the following IPs according to your MDP environment.

| platform.datorama.com (AWS US) | platform-eu.datorama.com (AWS EU) | platform-us2.datorama.com (AZURE US) | platform-eu2.datorama.com (AZURE EU) |
| --- | --- | --- | --- |
| 54.163.226.11 | 35.157.8.65 | 20.41.43.59 | 40.67.249.123 |
| 54.83.10.143 | 54.93.174.35 | 20.44.80.240 | 40.127.241.213 |

- **[Push Reports from MDP to Tableau](https://help.salesforce.com/s/articleView?id=mktg.mcidp_anlyz_tableau_push.htm&release=264.0.0&type=5)**  
    Use the push method to integrate your marketing data to create Tableau views, group them together, and then download them to Tableau Desktop. With the push method, you work in Salesforce Marketing Intelligence Data Pipelines. You can control where to send your data, which server to use, and which views you want to make available to your users. You can push a single view or multiple views.
- **[Use a Connector in Tableau to Pull Reports from MDP](https://help.salesforce.com/s/articleView?id=mktg.mcidp_anlyz_tableau_pull.htm&release=264.0.0&type=5)**  
    Connect to MDP from Tableau Desktop, Tableau Server, Tableau Online, or Tableau Prep using the Datorama connector.