---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3549e7499b6cff70fbb7ae1d1f46c3c63368e2a0efc24e550cfc3d03e163dbec
title: Modify an Agent Action Integration Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_asst_action_ip.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_action_ip.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12b00880f262ac161a5a16e01f210094ccfab743fdedca8a42099eaaecbf4165
description: You can customize the prebuilt BSA agent action IPs to add your own business logic and data validation.
products:
  - Financial Services
release: "264"
---
# Modify an Agent Action Integration Procedure

You can customize the prebuilt BSA agent action IPs to add your own business logic and data validation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d139761e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139761e71 ">To modify Integration Procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139761e71 ">Omnistudio Admin</td>

          </tr>
        </tbody>
      </table>

For example, if you want your service reps to collect MICR (Magnetic Ink Character Recognition) numbers from a customer for a stop check payment request, you can add logic to make the MICR number mandatory and validate if the user input to MICR number is nine digits. Similarly, you can add conditional logic to check if the Check Number exists and validate if the user input to Check Number is six digits.

1. Create an Integration Procedure from an existing StopCheckPayment\_CreateCase IP.
    1. From the Integration Procedure list view page, select and open the StopCheckPayment\_CreateCase IP that you want to customise for your agent.
    2. Create a new version to add your custom validation logic. For example, StopCheckPayment\_CreateCase - Version 1 in this case.
2. [Create conditional blocks and response actions](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_conditional_block_example_with_if_elseif_else_logic.htm&language=en_US) to handle different validation scenarios and test to verify the customizations.
    1. CheckNumberMissing: A conditional block and response action to handle cases where the check number is missing.
    2. MICRMissing: A conditional block and response action to handle cases where the MICR is missing.
    3. MICRIsNotNineDigits: A conditional block and response action to validate if the MICR is not nine digits.
    4. CheckNumberIsNotSixDigits: A conditional block and response action to validate if the check number is not six digits.
3. Click **Execute**.
    
    Verify that the JSON results are composed correctly according to the requirements.
4. Click **Configure Agentforce**.
5. Define the input and output data for the Integration Procedure in JSON format, and then click **Verify Data**.
    
    The data structure is updated automatically.
    
    1. Input Data: accountid (String), accountName (String), financialAccountNum (String), financialAccountType (String), checkDate (Date), payee (String), amount (Integer), checkType (String), startingCheckNumber (String), endingCheckNumber (String), checkNumber (String), MICR (String).
    2. Output Data: apiResponse (Object), caseId (String), caseNumber (String), svcCatalogRequestId (String), error (String), MICRValidationResult (String), CheckNumberValidationResult (String).
6. Click **Save**.
7. Activate the Integration Procedure.
    
    You can test for new validations in the Agentforce Conversation Preview.

You’re now ready to use the enhanced version of Check Payment Cancellation subagent in your Agentforce conversations.