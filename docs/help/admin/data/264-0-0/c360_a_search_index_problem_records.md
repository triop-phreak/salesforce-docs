---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f861ba47650739e6184f327f6f14cfbaa0c08e8c9a6b724b2155ed3bf961660
title: Troubleshoot Indexing Errors with Problem Records Log
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_search_index_problem_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_problem_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 330c01e27ce9a58543c136b8651169c8b04a5d0b402b440dd7b5a9cd5aa1e58a
description: When a search index can't process a file or record, Data 360 logs a problem record with the reason and how to resolve it.
products:
  - Data 360
release: "264"
---
# Troubleshoot Indexing Errors with Problem Records Log

When a search index can't process a file or record, Data 360 logs a problem record with the reason and how to resolve it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Data 360 logs problem records only for search indexes created on or after December 14, 2026. The problem records DLO isn't available for file-based indexes created through Agentforce Data Library.

## Problem Record Considerations

- Each supported search index has a problem records data lake object (DLO) named `SearchIndexName_PR`. The corresponding data model object (DMO) is named SearchIndexName PR.
- The name of the problem records DLO appears on the search index record page.
- Existing search indexes don't have a problem records DLO.
- Each problem record includes the event timestamp, record ID, file path, data source, data source object, error code, and error message.
- Data 360 deletes the problem records DLO when you delete the related search index. You don't delete it separately.
- You can't package a problem records DLO or add it to a data kit.
- Use a problem records DLO as input to a data transform, not as output.
- You can query the problem records DLO using Data Explorer, the Query Editor, or Query API. Always include the **Event Timestamp** field in your query to ensure that your queries run faster and run efficiently.

## Problem Record Error Codes

These errors result in a search index problem record.

 
| Error Code | Description and Resolution |
| --- | --- |
| `SI-ERR-EMPTY-FILEPATH` | The file path is empty, or the file path field isn't mapped. Add a file to the source record, or map the file path field. |
| `SI-ERR-DOWNLOAD-FAILED` | Data 360 couldn't download the file. Confirm that the file exists in the source system and that Data 360 can access it. |
| `SI-ERR-DOWNLOAD-AUTH-FAILED` | The source system rejected the credentials for the data stream. Reconnect the data stream, and then rebuild the search index. |
| `SI-ERR-FILE-NOT-AVAILABLE` | The file is still transferring to storage and is indexed on the next run. If the error persists, check the source system. |
| `SI-ERR-EMPTY-FILE` | The file has no content. Check the file in the source system, and upload it again. |
| `SI-ERR-UNSUPPORTED-FILETYPE` | The search index doesn't support the file type, or Data 360 can't transcribe the audio or video file. Remove the file from the data stream, or convert it to a supported format. |
| `SI-ERR-FILETYPE-NOT-SELECTED` | The file type is supported, but it isn't included in the search index configuration. Add the file type to the configuration, and then rebuild the search index. |
| `SI-ERR-SIZE-THRESHOLD-SKIP` | The file exceeds the search index size limit for its file type. Reduce the file size, or remove the file type from the search index configuration. |
| `SI-ERR-UNCOMPRESSED-SIZE-LIMIT` | The file exceeds the size limit when uncompressed. Split the file into smaller files or remove unused content, and then upload it again. |
| `SI-ERR-PARSE-FAILED` | The file can't be read because it's corrupted, malformed, or password protected. Open the file in its original application, save a valid copy, and then upload it again. |
| `SI-ERR-CHUNK-FAILED` | Processing didn't finish for the file. Upload the file again, or save and upload a new copy. |
| `SI-ERR-NO-CHUNKS` | The fields selected for the search index are empty. Add data to the fields, or select fields that contain data. |
| `SI-ERR-PREPEND-TOKEN-LIMIT` | The fields selected for prepending use the entire token limit of the search index, leaving no room for record content. Select fewer fields for prepending, or increase the token limit. |
| `SI-ERR-TRANSCRIBE-FAILED` | The file couldn't be transcribed. Confirm that it's a valid audio or video file, and then rebuild the search index. |
| `SI-ERR-NO-AUDIO-TRACK` | The video has no audio track, so it can't be transcribed. Add an audio track, and then upload the video again. |
| `SI-ERR-CONFIG-PK-MAPPING` | Indexing stopped because the primary key of the DLO isn't mapped to the primary key of the DMO. Map the primary keys, and then rebuild the search index. |
| `SI-ERR-UNKNOWN` | An internal error occurred while processing the record. Rebuild the search index. If the error persists, contact Salesforce Customer Support. |
| `SI-STAGE-StageName` | A processing stage, such as parsing or vector indexing, failed. Rebuild the search index. If the error persists, contact Salesforce Customer Support. |

#### See Also

- [_Salesforce Help_: View Search Index Status and Process History](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_view_search_index.htm&release=264.0.0&type=5 "View details of search index configurations from the Search Index list view and the object record view to monitor the indexing process.")