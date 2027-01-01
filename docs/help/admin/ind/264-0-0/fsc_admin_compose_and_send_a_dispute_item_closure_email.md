---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af64e90b35c0cb3d948602b8e35c131afdecda927d1666adfd2422b3407d6cbd
title: Compose and Send a Dispute Item Closure Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_compose_and_send_a_dispute_item_closure_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_compose_and_send_a_dispute_item_closure_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82a8de93af9b303d963a38d9dc0eb93545523f389034c7531021536d76edaac3
description: When the status of a disputed transaction is changed to Settled, a work item is created on the dispute item record page. The dispute case owner can act on the work item and complete the work.
products:
  - Financial Services
release: "264"
---
# Compose and Send a Dispute Item Closure Email

When the status of a disputed transaction is changed to Settled, a work item is created on the dispute item record page. The dispute case owner can act on the work item and complete the work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Unlimited</strong> Edition where <span>Financial Services Cloud</span> is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d253653e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d253653e66 ">To send a dispute item closure email:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d253653e66 ">
              <p>Prompt Template User</p>
              <p>AND</p>
              <p>Transaction Dispute Management AI</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR FSC Service</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Go to the record page of the dispute item whose status is updated to Settled.
2. In the work guide component, click **Open Email Composer**.
    
    The To field is automatically populated with the name of the customer who submitted the dispute request. The Related To field is automatically populated with the ID of the dispute record that the dispute request was submitted for.
3. Click **Draft with Einstein**, and then select the dispute-related prompt template.
    
    If you use a prebuilt email prompt template, then under Standard, select **Transaction Dispute Request Closure Email**. If you use a customized template, then under Custom, select the customized prompt template.![Select Transaction Dispute Request Closure Email prompt template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/transaction_dispute_management/closure_prompt_selection.png)
    
    The request is sent to a Large Language Model (LLM). Wait for the LLM to generate the draft response.
4. Review the generated email subject and body, and if necessary, edit the response before you send the email.
5. Send the email.
6. To close the work item, click **Finish**.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important This tool uses generative AI, which is known to include inaccurate or harmful responses. Before sharing externally, review the output for accuracy and safety. You assume responsibility for the output when sharing.