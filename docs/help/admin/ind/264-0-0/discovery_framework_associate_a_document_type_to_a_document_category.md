---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8aff5ecba722d6fc84dbd1c26805f9c00071486c54663c5f3bd84323ae2e45ba
title: Associate a Document Type with a Document Category
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/discovery_framework_associate_a_document_type_to_a_document_category.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.discovery_framework_associate_a_document_type_to_a_document_category.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ce7a42c812995b69fe4adecb197c5ea4d0a540921fe5f3900582f1fca296cb6
description: Use the Document Category Document Type junction object to link a document type to a document category. For example, associate the document types Driving License and SSN with the Identity Proof document category.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Associate a Document Type with a Document Category

Use the Document Category Document Type junction object to link a document type to a document category. For example, associate the document types Driving License and SSN with the Identity Proof document category.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5477e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5477e60 ">To associate a document type with a document category:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5477e60 "><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View
                permissions information</a>.</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Document Category Document Type, then select **Document Category Document Type**.
2. Click **New Document Category Document Type**.
3. Enter a label and an API name.
4. Select a document category.
5. Select a document type to associate with the document category.
    
    You can associate a document type with more than one document category.
6. To associate another document type with the same or a different document category, click **Save & New** or to finish, click **Save**.
    
    ![Associate a document type with a document category](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-discovery_framework-264-0-0-production-enus/2ff7e00b-b6f3-41b3-9871-d85677bb77fd/discovery_framework/images/discovery_framework_matrix_document_type_category_relate.png)