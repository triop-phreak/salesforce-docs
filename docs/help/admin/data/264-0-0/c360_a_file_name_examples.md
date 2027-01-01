---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6297ed371f49df41f20a12966d8d38575fea0f3f5b42b05f2d69af2a07e7c35
title: File Name Examples for File Storage Activation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_file_name_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_file_name_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eaaecab1852b62c1a243f4703a253228d02bcc3aab45592836357cadf9a23b7c
description: Based on the values configured for the fields of your file storage activation target, here are some examples of file names for Data 360 external activations.
products:
  - Data 360
release: "264"
---
# File Name Examples for File Storage Activation

Based on the values configured for the fields of your file storage activation target, here are some examples of file names for Data 360 external activations.

## File Naming for Segment Activations

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d209586e39">File Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d209586e42">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="File Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d209586e39 ">TeenagersInNewyork_EmailCampaign_2023-07-30-17-55-45-216_00000.csv</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209586e42 ">
              <p> Non-compressed / Non-encrypted CSV file with date/time suffix. This file name
                is predetermined based on the segment name and activation name.</p>
              <ul>
                <li>TeenagersInNewyork - Segment name</li>

                <li>EmailCampaign - Activation name </li>

                <li>2023-07-30-17-55-45-216 - Date/time suffix referring to the segment
                  publish/refresh time with milliseconds in yyyy-MM-dd-HH-mm-ss-SSS format.</li>

                <li>00000 - Part number. The number of files generated depends on the volume of
                  activated data. Each file has a part number (00000, 00001, 00002, and so on)
                  even if the activation produces only a single file.</li>

                <li>.csv - File extension</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="File Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d209586e39 ">TeenagersInNewyork_EmailCampaign_2023-07-30_00000.csv</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209586e42 ">Non-compressed / non-encrypted CSV file with date/time suffix referring to the
              segment publish/refresh time in yyyy-MM-dd format.</td>

          </tr>
          <tr class="">
            <td data-label="File Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d209586e39 ">TeenagersInNewyork_EmailCampaign_2023-07-30-17-55-45-216_00000.parquet.gz</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209586e42 "> Compressed / non-encrypted parquet file with date/time suffix. The gz refers
              to the compressed file </td>

          </tr>
          <tr class="">
            <td data-label="File Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d209586e39 ">TeenagersInNewyork_EmailCampaign_2023-07-30-17-55-45-216_00000.json.bz2.pgp</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209586e42 ">Compressed / PGP encrypted JSON file with date/time suffix in milliseconds. The
              bz2 refers to the compressed file, and the pgp refers to the encrypted file. PGP
              encryption is applicable only for SFTP activation target.</td>

          </tr>
          <tr class="">
            <td data-label="File Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d209586e39 ">WinterOffersForMobileAudience_2023-07-30-17-55-45_00000.json</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d209586e42 "> A custom file name. All activations to the activation target contain the same
              custom file name with a different date/time suffix based on the segment publish time
            </td>

          </tr>
        </tbody>
      </table>

## File Naming for Non-Segment Activations

For non-segment activations, such as batch DMO and API activations, the output file name always uses `<ActivationName>` irrespective of the predetermined file name you select for the activation target.

Example: EmailCampaign\_2023-07-30-17-55-45-216\_00000.csv

## Segment Metadata JSON File

For S3 (Legacy) targets, the filename is segment\_metadata.json.

For other file storage activation targets, the segment metadata JSON file uses the naming convention {File Name Type}\_{Date/Time Suffix}\_segment\_metadata.json, where the File Name Type and Date/Time Suffix are defined during the activation target setup. Example: TeenagersInNewYork\_EmailCampaign\_2023-07-30-17-55-45-216\_segment\_metadata.json