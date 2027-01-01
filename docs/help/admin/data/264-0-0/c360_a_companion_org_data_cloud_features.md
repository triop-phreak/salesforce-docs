---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8979653faca3f85c585b885794d2b60f92660d4c427663c09276e9f2f98e428a
title: Data 360 Features on Companion Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_companion_org_data_cloud_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_companion_org_data_cloud_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8181ac605c4e6cc0b4023dd512c6be2a8f0c94b26dcada5388a81bb51912ac91
description: Use the Data Cloud One app on a companion org to access Data 360 features shared from a Data 360 home org. Full Access means that users with the appropriate permission set can create, update, and delete configurations for the feature on the org they’re logged into.
products:
  - Data 360
release: "264"
---
# Data 360 Features on Companion Orgs

Use the Data Cloud One app on a companion org to access Data 360 features shared from a Data 360 home org. Full Access means that users with the appropriate permission set can create, update, and delete configurations for the feature on the org they’re logged into.

## Data 360 Features

What you can do depends on which org owns the object/record. An object/record owned by the home org is view-only in a companion org. For how ownership is assigned, see [Metadata Ownership in Connected Orgs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_metadata_ownership.htm&type=5&language=en_US). These Data 360 features are available in Data Cloud One.

   
| Data 360 Feature | Home Org | Companion Org | Companion Org Notes |
| --- | --- | --- | --- |
| Activations | Full Access | Full Access | On a companion org, only a user with the System Administrator profile and the Data Cloud Architect permission set can create an activation. |
| Activation Targets | Full Access | View Only |   |
| Batch Calculated Insights | Full Access | Full Access |   |
| Real-Time Calculated Insights | Full Access | View Only |   |
| Data Actions | Full Access | Full Access |   |
| Data Action Targets | Full Access | Full Access |   |
| Data Explorer | View Only | View Only |   |
| Data Graphs | Full Access | View Only |   |
| Data Models | Full Access | View Only |   |
| Data Streams | Full Access | No Access |   |
| Profile Explorer | View Only | View Only |   |
| Query Editor | Full Access | Full Access |   |
| Retrievers | Full Access | Full Access | When you create a retriever in a Data 360 home org, you can use it in the companion org in Prompt Builder and Flow. See [Retriever Support in Data Cloud One](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_data_cloud_one.htm&type=5&language=en_US) |
| Search Index | Full Access | Limited Access | Home org search indexes are synced to the companion org but can't be accessed in the Data Cloud One app. |
| Segments | Full Access | Full Access | You can create, update, and delete segments on a companion org. However, segment preview, [approximate count,](https://help.salesforce.com/s/articleView?id=data.c360_a_approximate_segment_population.htm&language=en_US) [vector search](https://help.salesforce.com/s/articleView?id=data.c360_a_add_vector_filters_segmentation.htm&language=en_US), the new attribute library navigation, [Einstein segment creation](https://help.salesforce.com/s/articleView?id=data.c360_a_create_segment_einstein_create.htm&language=en_US), and segment member validation aren’t supported in companion orgs. This applies to all segments, including those created in the companion org and those synced from the home org. |
| Semantic Layer | Full Access | Full Access | If the Sematic model contains data lake objects, Full Access isn't available. |
| Einstein Studio Models | Full Access | View Only |   |
| Document AI | Full Access | View Only |   |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Data lake objects are accessible via the Data Cloud REST API from a companion org.

## Platform Features

These are some of the Data 360-powered features that are available in home and companion orgs. For questions on other Platform features, contact Salesforce Customer Support.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d78359e385">Platform Feature</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d78359e388">Home Org</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d78359e391">Companion Org</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Platform Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d78359e385 ">Activation-Triggered Flows</td>

            <td data-label="Home Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e388 ">Full Access</td>

            <td data-label="Companion Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e391 ">Full Access</td>

          </tr>
          <tr class="">
            <td data-label="Platform Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d78359e385 ">Data Cloud-Triggered Flows</td>

            <td data-label="Home Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e388 ">Full Access</td>

            <td data-label="Companion Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e391 ">Full Access</td>

          </tr>
          <tr class="">
            <td data-label="Platform Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d78359e385 ">Related Lists Enrichment</td>

            <td data-label="Home Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e388 ">Full Access</td>

            <td data-label="Companion Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e391 ">Full Access</td>

          </tr>
          <tr class="">
            <td data-label="Platform Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d78359e385 ">Copy Field Enrichment</td>

            <td data-label="Home Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e388 ">Full Access</td>

            <td data-label="Companion Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e391 ">Full Access</td>

          </tr>
          <tr class="">
            <td data-label="Platform Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d78359e385 ">Data 360 Reporting</td>

            <td data-label="Home Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e388 ">Full Access</td>

            <td data-label="Companion Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e391 ">Full Access</td>

          </tr>
          <tr class="">
            <td data-label="Platform Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d78359e385 ">Tableau Cloud</td>

            <td data-label="Home Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e388 ">Full Access</td>

            <td data-label="Companion Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e391 ">Full Access</td>

          </tr>
          <tr class="">
            <td data-label="Platform Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d78359e385 ">Tableau Next</td>

            <td data-label="Home Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e388 ">Full Access</td>

            <td data-label="Companion Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e391 ">
              <p>Full Access </p>
              <p style="margin-bottom:0;">For more information,
                see <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_companion_org_analytics_features.htm&amp;language=en_US" target="_blank">Tableau Next Features on Companion Orgs</a></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Platform Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d78359e385 ">CRM Analytics</td>

            <td data-label="Home Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e388 ">Full Access</td>

            <td data-label="Companion Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e391 ">Full Access</td>

          </tr>
          <tr class="">
            <td data-label="Platform Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d78359e385 ">Custom Lightning / Flexi Pages</td>

            <td data-label="Home Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e388 ">Full Access</td>

            <td data-label="Companion Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e391 ">Full Access</td>

          </tr>
          <tr class="">
            <td data-label="Platform Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d78359e385 ">Salesforce Object Query Language (SOQL) / Query / Describe</td>

            <td data-label="Home Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e388 ">Full Access</td>

            <td data-label="Companion Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e391 ">Full Access</td>

          </tr>
          <tr class="">
            <td data-label="Platform Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d78359e385 ">Connect APIs</td>

            <td data-label="Home Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e388 ">Full Access</td>

            <td data-label="Companion Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e391 ">Full Access</td>

          </tr>
          <tr class="">
            <td data-label="Platform Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d78359e385 ">Prompt Builder</td>

            <td data-label="Home Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e388 ">Full Access</td>

            <td data-label="Companion Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e391 ">Full Access</td>

          </tr>
          <tr class="">
            <td data-label="Platform Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d78359e385 ">Static APEX</td>

            <td data-label="Home Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e388 ">Full Access</td>

            <td data-label="Companion Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e391 ">Not Available</td>

          </tr>
          <tr class="">
            <td data-label="Platform Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d78359e385 ">Dynamic APEX</td>

            <td data-label="Home Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e388 ">Full Access</td>

            <td data-label="Companion Org" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d78359e391 ">Full Access</td>

          </tr>
        </tbody>
      </table>