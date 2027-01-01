---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0d076f9e2fce7fc016102f0263c3fd12b6996d79dc0398e5de0b26ed34491c3
title: Connect Marketing Cloud Intelligence with Tableau
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_anlyz_tableau.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_anlyz_tableau.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1b5f47a5dc9acb69a1d1a367271ed09916eb755656fe38db9abe7bc3785d0ab
description: Connect Marketing Cloud Intelligence with Tableau to easily query your data. With the Marketing Cloud Intelligence Tableau integration, you get harmonization capabilities with Intelligence’s ETL solution and Tableau’s advanced visualization tools.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Connect Marketing Cloud Intelligence with Tableau

Connect Marketing Cloud Intelligence with Tableau to easily query your data. With the Marketing Cloud Intelligence Tableau integration, you get harmonization capabilities with Intelligence’s ETL solution and Tableau’s advanced visualization tools.

You can connect your data from Marketing Cloud Intelligence to Tableau in two ways:

- Marketing Cloud Intelligence integration with Tableau (push method)
- Marketing Cloud Intelligence connector in Tableau (pull method)

Here’s a comparison of the two methods looking at which features are available:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47081e53">Features</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47081e56">Marketing Cloud Intelligence Integration with Tableau</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47081e59">Marketing Cloud Intelligence Connector in Tableau</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d47081e53 ">Supported Tableau versions</td>

          <td data-label="Marketing Cloud Intelligence Integration with Tableau" class="slds-cell-wrap" style="vertical-align:top;" headers="d47081e56 ">
            <p>Tableau Server 2019.2 and later</p>
            <p>Tableau Online fully supported</p>
            <p style="margin-bottom:0;">Tableau Desktop 10.5 and later</p>
          </td>

          <td data-label="Marketing Cloud Intelligence Connector in Tableau" class="slds-cell-wrap" style="vertical-align:top;" headers="d47081e59 ">
            <p>Tableau Server 2020.3 and later</p>
            <p>Tableau Online fully supported</p>
            <p style="margin-bottom:0;">Tableau Desktop 2020.3 and later</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d47081e53 ">Managing exposure of Tableau views</td>

          <td data-label="Marketing Cloud Intelligence Integration with Tableau" class="slds-cell-wrap" style="vertical-align:top;" headers="d47081e56 ">Inside Marketing Cloud Intelligence, and you can define which views are sent to each
            location.</td>

          <td data-label="Marketing Cloud Intelligence Connector in Tableau" class="slds-cell-wrap" style="vertical-align:top;" headers="d47081e59 ">You can’t manage views because the token is at the workspace level. All views are
            available to all users in the workspace.</td>

        </tr>
        <tr class="">
          <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d47081e53 ">Configuration</td>

          <td data-label="Marketing Cloud Intelligence Integration with Tableau" class="slds-cell-wrap" style="vertical-align:top;" headers="d47081e56 ">Inside Marketing Cloud Intelligence you can define where and what to send to Tableau,
            which server you want to use, frequency, and so on.</td>

          <td data-label="Marketing Cloud Intelligence Connector in Tableau" class="slds-cell-wrap" style="vertical-align:top;" headers="d47081e59 ">All configuration is inside Tableau, except for view refresh configuration.</td>

        </tr>
        <tr class="">
          <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d47081e53 ">Field setup</td>

          <td data-label="Marketing Cloud Intelligence Integration with Tableau" class="slds-cell-wrap" style="vertical-align:top;" headers="d47081e56 ">Inside Marketing Cloud Intelligence by an admin.</td>

          <td data-label="Marketing Cloud Intelligence Connector in Tableau" class="slds-cell-wrap" style="vertical-align:top;" headers="d47081e59 ">Inside Tableau by a Tableau creator.</td>

        </tr>
      </tbody>
    </table>

Known Issues:

- To prevent data source failures, all Tableau reports have unique names.
- You can add or remove dimensions and measurements in reports that are part of an existing Tableau data source. However, changing names of dimensions and measurements that are part of a data source can cause processing failures.
- If your Tableau Server instance is protected for external applications, ask your team to allow the following IPs according to your Marketing Cloud Intelligence environment.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <thead class="slds-text-title_caps ">
          <tr><th class="slds-cell-wrap" scope="col" id="d47081e157">platform.datorama.com (AWS US)</th>
          <th class="slds-cell-wrap" scope="col" id="d47081e160">platform-eu.datorama.com (AWS EU)</th>
          <th class="slds-cell-wrap" scope="col" id="d47081e163">platform-us2.datorama.com (AZURE US)</th>
          <th class="slds-cell-wrap" scope="col" id="d47081e166">platform-eu2.datorama.com (AZURE EU)</th>
        </tr></thead>
        <tbody><tr class="">
          <td class="slds-cell-wrap" data-label="platform.datorama.com (AWS US)" headers="d47081e157">54.163.226.11<p>54.83.10.143</p>
            <p>54.227.219.146</p>
          </td>
          <td class="slds-cell-wrap" data-label="platform-eu.datorama.com (AWS EU)" headers="d47081e160">35.157.8.65<p>54.93.174.35</p>
          </td>
          <td class="slds-cell-wrap" data-label="platform-us2.datorama.com (AZURE US)" headers="d47081e163">20.41.43.59<p>20.44.73.165</p>
            <p>40.65.212.209</p>
          </td>
          <td class="slds-cell-wrap" data-label="platform-eu2.datorama.com (AZURE EU)" headers="d47081e166">40.67.249.123<p>52.155.226.154</p>
            <p>52.155.230.152</p>
          </td>
        </tr>
      </tbody></table>

Here’s a video about connecting Marketing Cloud Intelligence with Tableau:

- **[Push Reports from Marketing Cloud Intelligence to Tableau](https://help.salesforce.com/s/articleView?id=mktg.dato_anlyz_tableau_push.htm&release=264.0.0&type=5)**  
    Use the push method to integrate your marketing data to create Tableau views, group them together, and then download them to Tableau Desktop. With the push method, you work in Marketing Cloud Intelligence. You can control where to send your data, which server to use, and which views you want to make available to your users. You can push a single view or multiple views.
- **[Use a Connector in Tableau to Pull Reports from Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_anlyz_tableau_pull.htm&release=264.0.0&type=5)**  
    Connect to Marketing Cloud Intelligence from Tableau Desktop, Tableau Server, Tableau Online, or Tableau Prep using the Marketing Cloud Intelligence connector.