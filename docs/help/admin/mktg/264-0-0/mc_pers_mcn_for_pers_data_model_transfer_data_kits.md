---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 852c2d814e255254867ac7d1379c89b741b7de5d3f5297d8220a0b809a1cc66a
title: Metadata Transfer Data Kits and Contents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_data_model_transfer_data_kits.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_data_model_transfer_data_kits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fea4160086b92fff384ea58f3e8ce87dcded37dd4825adefae9da9b48873db58
description: The .zip file created by the metadata transfer tool contains two data kits–a profile & engagement data kit and a catalog data kit.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Metadata Transfer Data Kits and Contents

The .zip file created by the metadata transfer tool contains two data kits–a profile & engagement data kit and a catalog data kit.

  
| Data Kit Name | Data Kit Filename | Purpose |
| --- | --- | --- |
| Profile & Engagement Data Kit | `Persnl <dataset_name> Catalog Metadata Transfer` | This data kit contains both the Marketing Cloud Personalization Profile & Engagement data model and the Catalog data model. This data kit provides full configuration, including the necessary data streams. |
| Catalog Data Kit | `Persnl <dataset_name> Prfl Engmt Metadata Transfer` | This data kit contains only the Catalog data model. It is intended for use only if web data streams are already created. |

The Profile & Engagement data kit contains two data stream bundles. One bundle is for web data streams, and the other is for profile data streams.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71041e97">Data Stream</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71041e100">Bundle Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71041e103">Contents</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Data Stream" class="slds-cell-wrap" style="vertical-align:top;" headers="d71041e97 ">Web Data Stream</td>

          <td data-label="Bundle Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71041e100 "><code>&lt;dataset_name&gt;_Web_Bundle_Data_Streams</code></td>

          <td data-label="Contents" class="slds-cell-wrap" style="vertical-align:top;" headers="d71041e103 ">
            <p>Web data streams for ingesting profile and engagement data:</p><a name="mc_pers_mcn_for_pers_data_model_transfer_data_kits__ul_kj1_lyq_s3c"><!-- --></a>
            <ul id="mc_pers_mcn_for_pers_data_model_transfer_data_kits__ul_kj1_lyq_s3c">
              <li>Behavioral Events</li>

              <li>Identity</li>

              <li>ContactPointEmail</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Stream" class="slds-cell-wrap" style="vertical-align:top;" headers="d71041e97 ">Profile Data Stream</td>

          <td data-label="Bundle Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71041e100 "><code>&lt;dataset_name&gt;_Profile_Bundle_Data_Streams</code></td>

          <td data-label="Contents" class="slds-cell-wrap" style="vertical-align:top;" headers="d71041e103 "><a name="mc_pers_mcn_for_pers_data_model_transfer_data_kits__ul_o34_pyq_s3c"><!-- --></a>
            <ul id="mc_pers_mcn_for_pers_data_model_transfer_data_kits__ul_o34_pyq_s3c">
              <li dir="ltr">
                <p dir="ltr">DMOs for enabled profile objects</p>
              </li>

              <li dir="ltr">
                <p dir="ltr">All Marketing Cloud Personalization user attributes defined on each
                  DMO</p>
              </li>

              <li dir="ltr">
                <p dir="ltr">DMOs for enabled Marketing Cloud Personalization catalog object type
                  and their relationships</p>
              </li>

              <li dir="ltr">
                <p dir="ltr">All data lake objects (DLOs)</p>
              </li>

              <li dir="ltr">
                <p dir="ltr">S3 Connector Data Streams for each enabled catalog object to
                  facilitate catalog ingestion</p>
              </li>

              <li dir="ltr">
                <p dir="ltr">S3 Connector Data Stream for Individual DMO to facilitate ingestion
                  as a Marketing Cloud Personalization User ETL stream</p>
              </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

The catalog data kit contains only catalog-specific objects, DLOs, and streams. Each catalog object has its own stream for ingestion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71041e205">Bundle Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71041e208">Contents</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Bundle Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71041e205 "><code>&lt;dataset_name&gt;_Catalog_Bundle_Data_Streams</code></td>

          <td data-label="Contents" class="slds-cell-wrap" style="vertical-align:top;" headers="d71041e208 "><a name="mc_pers_mcn_for_pers_data_model_transfer_data_kits__ul_t11_vyq_s3c"><!-- --></a>
            <ul id="mc_pers_mcn_for_pers_data_model_transfer_data_kits__ul_t11_vyq_s3c">
              <li dir="ltr">
                <p dir="ltr">DMOs for enabled Marketing Cloud Personalization catalog object type
                  and relationship</p>
              </li>

              <li dir="ltr">
                <p dir="ltr">All data lake objects (DLOs)</p>
              </li>

              <li dir="ltr">
                <p dir="ltr">S3 Connector Data Streams for each enabled catalog object to allow
                  for catalog ingestion</p>
              </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>