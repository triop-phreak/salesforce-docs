---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af9e2aa05cbe8aaea0fe404258878abb126cf023653acd63982cc0d59162a624
title: Sample of Automated Document Queues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_document_automation_sample_queues.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_document_automation_sample_queues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e67aab519b504f27ebce9396b896fcc10fb99e3bfa39e3420f949e5636d310e0
description: Automate document processing by routing received documents to different queues as they progress through your workflow.
products:
  - Health
release: "264"
---
# Sample of Automated Document Queues

Automate document processing by routing received documents to different queues as they progress through your workflow.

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

For example, design a simple workflow to route received documents to an intake queue and then to a transformed document queue. Design a more complex workflow to route documents through additional queues and processes, such as to regional teams or specialists. To help your team work more efficiently, use document queues along with the Composite API.

As a document moves from one queue to another, your workflow can update the Received Document status to Processing, Completed, or Needs Review. To provide context, use custom text in the Status Reason field. For example, add tracking information or an invocable action failure message as a status reason.

Use this sample flow as is or as a starting point to create your own flow.

1. Make sure your users have access to the Intelligent Document Automation features.
    
    See [Set Up Intelligent Document Automation Users](https://help.salesforce.com/articleView?id=admin_document_automation_users.htm&language=en_US) for the user setup requirements.
2. Set up a queue called Inbound Documents for newly received documents.
    1. Select the **Received Document** object.
    2. Add team members responsible for processing documents.
3. Create and activate a record-triggered flow that moves newly received documents to the Inbound Documents queue.
    1. In the Start element, trigger the flow when a Received Document record is created and the IsActive field is True. Optimize the flow for actions and related records.
    2. Add a Get Records element that gets records of the Group object with a DeveloperName equal to the API name of your Inbound Documents queue.
    3. Add an Assignment element that sets an Owner ID variable to the Group ID from the Get Records step.
    4. Add an Update Records element that updates the Owner ID of the Received Document record that triggered the flow.
4. Create a Received Document record from a list view or through an API. Your flow automatically assigns record ownership to the Inbound Documents queue.
5. Set up a queue called OCR Extract Complete for documents that have had their data extracted.
    1. Select the **Received Document** object.
    2. Add team members responsible for processing documents.
6. Create and activate a record-triggered flow that moves documents that have had their data extracted to the OCR Extract Complete queue.
    1. In the Start element, trigger the flow when a Received Document record is updated and the OcrStatus field is Success. Optimize the flow for actions and related records.
        
        Also select the option to include a Run Asynchronously path. Including this path helps prevent errors if something goes wrong with the Process Received Document invocable action that runs in the background.
    2. Add a Get Records element that gets records of the Group object with a DeveloperName equal to the API name of your OCR Extract Complete queue.
    3. Add an Assignment element that sets an Owner ID variable to the Group ID from the Get Records step.
    4. Add an Update Records element that updates the Owner ID of the Received Document record that triggered the flow.
7. To trigger a text extraction process, attach a Content Document record to a Received Document record by uploading a file manually or using the Composite API. After a few moments, the process completes and the flow automatically assigns record ownership to the OCR Extract Complete queue.

#### See Also

- [_Salesforce Help_: Create Queues](https://help.salesforce.com/s/articleView?id=service.setting_up_queues.htm&type=5&language=en_US)
- [_Salesforce Help_: Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)
- [_Rest API Developer Guide_: Composite](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite_composite.htm)