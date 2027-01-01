---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a688d40feace39a2816c4079947655388fbd99f53d652899250bb58ae1b802e
title: Flatten Transcript Files by Using a UDLO Streaming Transform
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_streaming_transform_udlo_flatten_transcripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_streaming_transform_udlo_flatten_transcripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22696fa65e4866406aeab7b0e60243baf37341d36066f8d21ccf0a93014c54fa
description: Turn JSON transcript files stored in Salesforce Drive into structured, queryable rows. Create a streaming data transform that uses an unstructured data lake object (UDLO) as its source, downloads the referenced JSON file, and writes each transcript entry as an individual row in the target data lake object.
products:
  - Data 360
release: "264"
---
# Flatten Transcript Files by Using a UDLO Streaming Transform

Turn JSON transcript files stored in Salesforce Drive into structured, queryable rows. Create a streaming data transform that uses an unstructured data lake object (UDLO) as its source, downloads the referenced JSON file, and writes each transcript entry as an individual row in the target data lake object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d33248e67">User Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33248e67 ">To create a streaming data transform:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33248e67 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

- A UDLO source with its category set to Directory Table that points to the Salesforce Drive location of your JSON transcript files.
- A JSON transcript file uploaded to the directory location referenced by the UDLO.
- A target data lake object.

This flow applies to streaming transforms for transcript ingestion. The transform calls the `download_file()` function on the UDLO file path column to retrieve the JSON content, and then uses `JSON_TABLE` to flatten each transcript entry into its own row. Only insert events from the UDLO change data feed are processed.

1. Confirm that your UDLO source is active and that the JSON file is uploaded to the configured directory location.
    1. In Data Explorer, verify the record’s file path.
2. In Data 360, select **Data Transforms**, and then click **New**.
3. Select **Streaming** as the transform type.
4. Select your UDLO as the source object.
5. Name the transform, for example, UDLO Transcript Transform.
6. In the SQL editor, enter a statement that calls `download_file()` on the UDLO file path column and uses `JSON_TABLE` to flatten each transcript entry.
    
    For example:
    
    `SELECT concat(source__dll.id__c, transcript_id) AS id__c, parsed_json.transcript, parsed_json.speaker FROM source__dll, JSON_TABLE(download_file(source__dll.FilePath__c), '.transcriptEntries[*]'COLUMNS(transcriptidTEXTPATH'.text', transcript TEXT PATH '.text',speakerTEXTPATH'.speaker')) AS parsed_json`
7. Create the target data lake object during setup, or select an existing one.
8. Click **Validate**.
9. Save the transform.

A UDLO named UDLO\_DMO\_Streaming\_Source points to a Salesforce Drive directory that holds a JSON file with four transcript entries. After the transform’s initial sync completes, the target table ProfilePrime contains four rows, one for each transcript entry, with the speaker and transcript text extracted from the JSON payload.

Monitor the transform’s Last Run Time to confirm that new transcript files are processed.