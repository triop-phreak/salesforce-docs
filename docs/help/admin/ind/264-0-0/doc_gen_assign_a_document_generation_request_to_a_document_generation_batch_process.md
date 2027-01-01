---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1cef3c3469e45a7e6108786b31c51fd48619fef6893dd092991de7b918c11ce4
title: Assign a Document Generation Request to a Omnistudio Document Generation Batch Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_assign_a_document_generation_request_to_a_document_generation_batch_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_assign_a_document_generation_request_to_a_document_generation_batch_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e2022d07e216d974a3a9b1dc215503cc835653fd44bbe7e148e802cd1011146
description: When you create a document generation process request, you can assign it to a document generation batch process.
products:
  - Omnistudio Doc Gen
release: "264"
---
# Assign a Document Generation Request to a Omnistudio Document Generation Batch Process

When you create a document generation process request, you can assign it to a document generation batch process.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">REQUIRED EDITIONS</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Unlimited</strong>, <strong class="uicontrol">Professional</strong>, and <strong class="uicontrol">Developer Editions</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">User Permissions Needed </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To turn on document generation batch process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">DocGen Designer permission set</td>

          </tr>
        </tbody>
      </table>

1. To access the Document Generation Processes list page.
    1. In your browser's address bar, replace everything after **.com/** in your org URL with 0nn.
        
        For example, if your org URL is https://mycompany.lightning.force.com/lightning/r/Quote/0Q0J4000000xxxxxxx/view, change it to https://mycompany.lightning.force.com/0nn.
    2. Press **Enter**.
        
        To make Document Generation Processes available in the App Launcher, see [Enable Access to Document Generation Processes from the App Launcher](https://help.salesforce.com/s/articleView?id=ind.doc_gen_access_dgp.htm&language=en_US).
2. Click **New**.
3. In Document Generation Batch Processes, select the batch generation process that you want to assign to the new document generation process.
    
    You can assign document generation processes to a batch when the batch is in New, In Progress, or Queued status. You can’t assign requests after the batch reaches Completed.
4. Enter the details of the document generation process.
    
    See [DocumentGenerationProcess](https://developer.salesforce.com/docs/atlas.en-us.clm_developer_guide.meta/clm_developer_guide/sforce_api_objects_documentgenerationprocess.htm?q=request%20text).
5. Save your changes.
    
    The document generation process is created, and it opens on the **Details** tab. The Document Generation Batch Process field shows the batch process associated with the document generation process request.
    
    ![Document Generation Request Assigned to a Document Generation Batch Process](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/resources-product/images/doc_gen/doc_gen_docgenprocess_associated_with_batch_process.png)