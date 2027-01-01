---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4cee43b4209e05e97156dd291eee0daf1f5e3e09142be26008eadf5f850854d
title: Set Up Out Of Sequence Endorsement Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_out_of_sequence_endorsement_set_up_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_out_of_sequence_endorsement_set_up_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 691e7fd2c10440d710d163e62fc6a2ee4a4c2743430352c2e745c2325d0d2c1e
description: Configure flows to support Out-of-Sequence Endorsements (OOSE). Create a Modify Policy flow to show impacted policy versions before generating an endorsement quote, and update the Endorse Policy flow so it calls the correct invocable action depending on whether the endorsement is normal or OOSE.
products:
  - Insurance
release: "264"
---
# Set Up Out Of Sequence Endorsement Flows

Configure flows to support Out-of-Sequence Endorsements (OOSE). Create a Modify Policy flow to show impacted policy versions before generating an endorsement quote, and update the Endorse Policy flow so it calls the correct invocable action depending on whether the endorsement is normal or OOSE.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Digital Insurance Platform</td></tr></tbody></table>

## Configure the Modify Policy Flow

Build a flow that shows impacted policies before creating an endorsement quote.

1. In Setup, find and select **Flows**.
2. Click **New Flow** and select **Screen Flow**.
3. Add a Get Records element to fetch the policy from which the endorsement quote will be created (for example, policyV2).
4. Use these conditions to fetch all impacted policies.
    
      
    | field | operator | value |
    | --- | --- | --- |
    | Reference Policy Number | Equals | policyV2.ReferencePolicyNumber |
    | Effective From Date | Greater Than or Equal | Create Quote > Effective Date |
    | isValidDate | Equals | True |
    
    ![Modify Policy Flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/o/out_of_sequence_modify_policy_flow.png)
5. Add a Screen element with a Data Table component to display the impacted policies.
6. Add an Action element to call the createQuote invocable action to create the endorsement quote.
7. Save and activate the flow.

## Configure the Endorse Policy Flow

Update the endorsement flow so it calls the correct invocable action depending on the type of endorsement.

1. In Setup, find and select **Flows**.
2. Create a new flow or edit an existing Endorse Policy flow.
3. Add a Decision element to check whether the endorsement is out-of-sequence.
    1. Use a custom checkbox field, such as isOOSE, on the quote.
    2. Update this field when you create the quote.
4. If isOOSE = false, call the endorsePolicy invocable action.
5. If isOOSE = true, call the createOOSE IA.
    1. Fetch the policyId required for OOSE from the sourceInsurancePolicy field.
    2. Create an Apex-Defined Variable of type OutOfSequencePolicyEndorsementInputRep.
    3. Create variables to pass required and optional values.
6. Assign the variables to the input rep and pass it to the createOOSE invocable action.
    
      
    | variable | description | required |
    | --- | --- | --- |
    | contextId | Context ID of the endorsement quote. | Yes |
    | policyId | ID of the active policy version. Fetch this from the sourceInsurancePolicy field. | Yes |
    | effectiveDate | Effective date of the endorsement in YYYY-MM-DD format. Ensure the flow validates the format before passing it. | Yes |
    | insurancePolicy.policyName | Custom policy name for the endorsed version. | No |
    | insurancePolicy.policyNumber | Custom policy number for the endorsed version. | No |
    | transactionRecord.name | Custom name for the OOSE transaction record. | No |
    | fieldSetIds.policyFieldSetId | Field set ID for InsurancePolicy. | No |
    | fieldSetIds.assetFieldSetId | Field set ID for InsurancePolicyAsset. | No |
    | fieldSetIds.coverageFieldSetId | Field set ID for InsurancePolicyCoverage. | No |
    | fieldSetIds.participantFieldSetId | Field set ID for InsurancePolicyParticipant. | No |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note The Out-of-Sequence Policy Endorsement invocable action accepts the effectiveDate only in YYYY-MM-DD format. Make sure the flow validates and converts the date to this format before passing it.
7. Save and activate the flow.
8. Review the sample request payload for Create Out of Sequence Policy Endorsement invocable action.
    
    ```
    {
      "inputs": [
        {
          "outOfSequencePolicyEndorsementInputRep": {
            "contextId": "0000000i18tq18g00291756887529235fa93a78767224150998f3da85fa50e14",
            "policyId": "0YTZM0000004Cs34AE",
            "effectiveDate": "2025-06-01",
            "insurancePolicy": {
              "policyName": "New OOSE Policy",
              "policyNumber": "New OOSE Policy"
            },
            "transactionRecord": {
              "name": "OOSE transaction"
            },
            "fieldSetIds": {
              "policyFieldSetId": "xxx",
              "assetFieldSetId": "xxx",
              "participantFieldSetId": "xxx",
              "coverageFieldSetId": "xxx"
            }
          }
        }
      ]
    }
    ```