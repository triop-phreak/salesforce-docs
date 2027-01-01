---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79a178addcf63c862f635bfbeac60758efc49dc19b6496183de7ff82c3815499
title: Create and Import Documents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_document_automation_create_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_document_automation_create_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e6a1c99e7e3e2ac8cf8a6016977b3964e5464536a41af9968978840083d0262
description: You can integrate a fax system with Health Cloud's Intelligent Document Automation features by creating and importing documents programmatically.
products:
  - Health
release: "264"
---
# Create and Import Documents

You can integrate a fax system with Health Cloud's Intelligent Document Automation features by creating and importing documents programmatically.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

To bring a new document into Health Cloud from an external source such as a fax system, create a Content Document record and a Received Document record. Then link the two records together with a Content Document Link record.

Health Cloud supports .pdf, .jpg, .jpeg, and .png file types.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)

Tip For setup help, see the [Quick Start](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/quickstart.htm) section of the Salesforce REST API Developer Guide.

1. Make sure your users have access to the Intelligent Document Automation features.
    
    See [Set Up Intelligent Document Automation Users](https://help.salesforce.com/articleView?id=admin_document_automation_users.htm&language=en_US) for the user setup requirements.
2. Create a Content Document record.
    
    See [Inserting a New Document](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_sobject_insert_update_blob.htm) in the Salesforce REST API Developer Guide for instructions.
    
    This record gives you a Content Document ID.
3. Create a Received Document record.
    
    See [ReceivedDocument](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/sforce_api_objects_receiveddocument.htm) in the Health Cloud Developer Guide for details.
    
    For the Name field, use the name of the uploaded content document.
    
    1. If you have the Intelligent Form Reader license, keep Disable Auto OCR = false (unchecked).
    2. Keep Active = true (checked).
    
    This record gives you a Received Document ID.
    
    See the Developer Guide for other ReceivedDocument fields you can use for mapping metadata.
4. Create a Content Document Link record to join these two IDs, with the sharing mode set to I (inferred).
    
    See [ContentDocumentLink](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentdocumentlink.htm) in the Object Reference for the Salesforce Platform for details.

To optimize the operation, consider these alternative approaches:

- You can use the [Composite API](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_composite.htm) to create both the content document and received document records.
- If the document is under 35 MB, you can use the Composite API to create the content document record, received document record, and the content document link that joins the two records.

To further automate document processing, route received documents to different queues as they progress through your workflow.

#### See Also

- [Sample of Automated Document Queues](https://help.salesforce.com/s/articleView?id=ind.hc_admin_document_automation_sample_queues.htm&release=264.0.0&type=5 "Automate document processing by routing received documents to different queues as they progress through your workflow.")