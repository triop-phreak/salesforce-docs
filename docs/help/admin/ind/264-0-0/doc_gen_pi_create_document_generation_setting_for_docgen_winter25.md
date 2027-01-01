---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 391d3bf08d1ece032f78f699542155918d7a72021d29649243c3f0e628a6238a
title: Configure Document Generation Setting for Omnistudio Document Generation Winter '25 and later releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_pi_create_document_generation_setting_for_docgen_winter25.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_create_document_generation_setting_for_docgen_winter25.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 169f30a0fc5dec4e6d8a75fb174cbd68c6626c3e06e91484761325abb26c3cfa
description: In the document generation setting, you can specify the default mechanism for document generation. The server-side document generation is an asynchronous process designed to efficiently render large and complex documents and generate documents in batches. Batch document generation represents a grouping of server-side document generation requests associated with a batch document generation ID. Only one batch document generation request can be processed at a time. You can prevent document generation requests from running indefinitely by turning on the time-out setting. Any individual or batch document generation requests that exceed the specified time limit but are still in progress are terminated and marked as failed. The default timeout is set to 6 hours.
products:
  - Omnistudio Document Generation
release: "264"
---
# Configure Document Generation Setting for Omnistudio Document Generation Winter '25 and later releases

In the document generation setting, you can specify the default mechanism for document generation. The server-side document generation is an asynchronous process designed to efficiently render large and complex documents and generate documents in batches. Batch document generation represents a grouping of server-side document generation requests associated with a batch document generation ID. Only one batch document generation request can be processed at a time. You can prevent document generation requests from running indefinitely by turning on the time-out setting. Any individual or batch document generation requests that exceed the specified time limit but are still in progress are terminated and marked as failed. The default timeout is set to 6 hours.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Professional**, **Enterprise**, **Unlimited**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d11083e55">USER PERMISSIONS
              NEEDED</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d11083e55 "> To create and confirgure the document
              generation setting:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11083e55 ">CLM Admin</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter document generation, then select **Document Generation Settings**.
2. Click **New**.
3. Enter the values to create the document generation setting.
    1. Enter a label for the document generation settings, such as DocGen.
        
        The API Name defaults to the label value.
    2. In Document Template Library Name, enter DocgenDocumentTemplateLibrary.
    3. In Generation Mechanism, select **Server-Side**.
    4. In Preview Type, select **PDF** or **Thumbnail**.
    5. To use the server-side document generation mechanism, turn on Enable Server-Side Document Generation.
    6. To group server-side document generation requests with a batch document generation ID, turn on Enable Batch Document Generation.
    7. In Batch Docgen Percent Limit Per Hour, specify the maximum percentage of hourly server-side document generation requests used for batch processing.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)
        
        Note This setting applies only to the Gov Cloud customers using Omnistudio document generation 1.0. This field isn't applicable for customers who are using Document Generation 2.0. See [Get Started With Document Generation 2.0](https://help.salesforce.com/s/articleView?id=ind.doc_gen_docgen_two.htm&type=5&language=en_US).
    8. To terminate all InProgress document generation requests after a specified time interval, turn on ​​Enable InProgress DocGen Request Time Out.
    9. In **InProgress DocGen Request Time Out (hrs)**, specify the time interval (in hours) after which InProgress DocumentGenerationProcess records are terminated, and the request status is updated to failed.
4. Click **Create**.

See Also

[Metering and Throttling](https://help.salesforce.com/s/articleView?id=ind.doc_gen_metering_and_throttling.htm&language=en_US&type=5)

[Omnistudio Server-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_server_side_document_generation_391775.htm&release=264.0.0&type=5 "Server-Side document generation is an asynchronous process that's built to handle the rendering of large and complex documents, and for generating documents in batches. The Server-Side document generation service is secure and scalable and is hosted on Salesforce Hyperforce. The generated document is stored in your Salesforce org and is attached to the object for which it's generated.")