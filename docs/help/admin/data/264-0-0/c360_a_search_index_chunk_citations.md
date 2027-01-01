---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca6ba3c5177e51f7a94101ab95949b56d03df7c266ac783b080aa57a0bd7305c
title: Citations for Content Chunks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_search_index_chunk_citations.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_chunk_citations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2544ddd22422f43650b3e2429b3d1d96cdff7e632a7d20dce9530c2ee19cd8e4
description: Verify the accuracy of AI responses grounded in your unstructured data with inline citations for content chunks. When you create a search index in Data Cloud, the index creates citations for each chunk.
products:
  - Data 360
release: "264"
---
# Citations for Content Chunks

Verify the accuracy of AI responses grounded in your unstructured data with inline citations for content chunks. When you create a search index in Data Cloud, the index creates citations for each chunk.

Data Cloud adds these citations for unstructured data.

 
| File Type | Citations |
| --- | --- |
| PDF | Page number, file type |
| Excel | Page number, page name, and file type |
| PowerPoint | Page number, file type |
| Audio and video files | Start and end time stamps, file type |
| Other file formats | File type |

Citations use this JSON structure.

- PDF
    
    ```json
    {
      type: pdf,
      page_number: 1
    }
    ```
- Excel
    
    ```json
    {
      type: xlxs,
      page_number: 1,
      page_name: Sheet1
    }
    ```
- Audio and video files
    
    ```json
    {
      type: mp4,
      start_time: 0.0,
      end_time: 10.4
    }
    ```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note If you have existing search indexes, [rebuild those indexes](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_rebuild_search_index.htm&release=264.0.0&type=5 "If a Data 360 search index doesn't process properly, you can trigger a full rebuild of the index from the list page or the object record view.") for Data Cloud to add the `citation__c` field to the chunk DMO and populate it with citations.