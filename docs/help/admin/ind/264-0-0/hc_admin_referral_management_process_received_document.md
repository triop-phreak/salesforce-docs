---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5626f8f5c97afd3a100bba8c06eaf2b79f0aa49a84e8106a1ef78fc9c8dc684
title: Create Referrals from Inbound Documents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_process_received_document.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_process_received_document.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51b8971b08c3360e8257f8cb8c17171b10b45b5c4271287f3d304ead514c9a9b
description: Transform documents received by email and fax into clinical service requests. You can automate referral creation by designing a workflow that uses Intelligent Document Automation features and the Process Received Document invocable action.
products:
  - Health
release: "264"
---
# Create Referrals from Inbound Documents

Transform documents received by email and fax into clinical service requests. You can automate referral creation by designing a workflow that uses Intelligent Document Automation features and the Process Received Document invocable action.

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

The Process Received Document invocable action uses text extracted from received documents to populate details about the patient and the procedure or diagnostic service requested. For example, route received documents to an intake queue and then to a transformed document queue.

- Create a queue for newly received documents, and another queue for documents that have had their data extracted.
- Use a record-triggered flow to move newly received documents to the inbound documents queue.
- Use another record-triggered flow to move documents that have had their data extracted to the processed documents queue. If a Received Document record’s OcrStatus triggers the flow, select the option to include a Run Asynchronously path. Including this path helps prevent errors if something goes wrong with the Process Received Document invocable action that runs in the background.

Make sure users who manage referrals have access to the IsAccepted field on the Clinical Service Request object.

#### See Also

- [Sample of Automated Document Queues](https://help.salesforce.com/s/articleView?id=ind.hc_admin_document_automation_sample_queues.htm&release=264.0.0&type=5 "Automate document processing by routing received documents to different queues as they progress through your workflow.")