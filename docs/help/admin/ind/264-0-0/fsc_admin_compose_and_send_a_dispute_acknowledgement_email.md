---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f60fe7ef5409b9835eb1a0dbd81595525420e48548e953efe7d576f3287d615
title: Compose and Send a Dispute Acknowledgment Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_compose_and_send_a_dispute_acknowledgement_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_compose_and_send_a_dispute_acknowledgement_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf7b7dfbb3bd576676a6d45ea377a12f65a91967e55355a4ab30bbc74fabb66d
description: When a dispute request is submitted, a work item is created on the dispute record page. The dispute case owner can act on the work item and complete the work.
products:
  - Financial Services
release: "264"
---
# Compose and Send a Dispute Acknowledgment Email

When a dispute request is submitted, a work item is created on the dispute record page. The dispute case owner can act on the work item and complete the work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Unlimited</strong> Edition where <span>Financial Services Cloud</span> is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d334543e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d334543e66 ">To send a dispute acknowledgment email:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d334543e66 ">
              <p>Prompt Template User</p>
              <p>AND</p>
              <p>Transaction Dispute Management
                AI</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR FSC Service</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Go to the record page of the dispute request that you want to acknowledge.
2. In the work guide component, click **Open Email Composer**.
    
    The To field is automatically populated with the name of the customer who submitted the dispute request. The Related To field is automatically populated with the ID of the dispute record that the dispute request was submitted for.
3. Click **Draft with Einstein**, and then select the dispute-related prompt template.
    
    If you use a prebuilt email prompt template, then under Standard, select **Transaction Dispute Request Acknowledgment Email**. If you use a customized template, then under Custom, select the customized prompt template.![Select Transaction Dispute Request Acknowledgment Email prompt template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/transaction_dispute_management/ack_prompt_selection.png)
    
    The request is sent to a Large Language Model (LLM). Wait for the LLM to generate the draft response.
4. Review the generated email subject and body, and if necessary, edit the response before you send the email.
5. Send the email.
6. To close the work item, click **Finish**.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important This tool uses generative AI, which is known to include inaccurate or harmful responses. Before sharing externally, review the output for accuracy and safety. You assume responsibility for the output when sharing.