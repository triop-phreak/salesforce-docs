---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d568bff30161cc023534a84699c41f299e5280cef88658d908df66d59d96d843
title: Using the clm/asyncQuoteToContract Omniscript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_using_the_clm_asyncquotetocontract_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_using_the_clm_asyncquotetocontract_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8abadd8001fdad56a8c3f493af12690e46dd0c4b52a138bdd0439e4e1a13953c
description: This Omniscript creates contracts based on large quotes. Using the Object ID, you pick a template, and the Omniscript generates the document, which you can download or email as a Microsoft Word file or PDF file.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Using the clm/asyncQuoteToContract Omniscript

This Omniscript creates contracts based on large quotes. Using the Object ID, you pick a template, and the Omniscript generates the document, which you can download or email as a Microsoft Word file or PDF file.

You can launch this Omniscript through the **Create Contract In Batch** Vlocity action.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

This feature is available in ​Salesforce Industries Communications, Media, and Energy Fall '20 release and later releases.

## Omniscript Steps

The sample **clm/asyncQuoteToContract** Omniscript contains the following steps.

1. Enter Details
    
    Define the following details.
    
    **Object ID**: Automatically populated if using the **Create Contract In Batch**.
    
    **Process Sub Quotes**: Select this option if you want CLM to include other sub quotes that are part of the parent quote. If you don't select this option, you don't see the **Contract Hierarchy Type** field.
    
    **Contract Hierarchy Type** (Required if you selected the **Process Sub Quotes** option)
    
    - **Flat**: CLM creates one parent contract with the line items of all the quotes.
    - **Two-Level**: CLM creates sub contracts from the sub quotes and the parent contract from the parent quote.
    
    ![Multi site enter details Omniscript screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/multisiteosstep1.png)
2. Parent Contract Details
    
    Enter additional details for the parent contract, such as the start date, contract term, and record type. Also, you can select whether this contract is a frame agreement.
    
    If you selected **Flat** in the previous step, CLM generates the contract IDs and displays them in the next step.
    
    If you selected **Two-Level** in the previous step, your next step is entering sub contract details. Then CLM generates the contract IDs and displays them in the next step.
    
    ![Illustrates the Parent Contract Details Omniscript step.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/batchosstep2.png)
3. Job Submitted
    
    You can use the following Ids to get more information.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_tip.png)
    
    Tip
    
    You can also set up an email notification for when the job is finished. For details, see [Set Up Email Notification for Large Quote Creation](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_email_notification_for_large_quote_creation_378623.htm&release=264.0.0&type=5 "To receive an email notification when CLM finishes creating your large quotes, you can create a trigger.").
    
    **Parent Contract Id**: Use this Id to find the contract on the **Contracts** page.
    
    **Create Parent Contract Lines Apex Job Id**: Use this Id to check on the progress of the Apex job that creates the parent contract. (Go to Setup > Apex Jobs.)
    
    **Create Sub Contract Lines Apex Job Id**: Use this Id to check on the progress of the Apex job that creates the sub-contracts. (Go to Setup > Apex Jobs.)
    
    ![Illustrates the Job Submitted Omniscript step.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/batchosstep3.png)

## Omniscript Structure

Review these properties in this Omniscript. If you want to make changes to the structure, Vlocity recommends that you clone a copy of this Omniscript and rename it.

- EnterDetails
    
    This step sets the options you select for ObjectID, whether to process sub quotes, and how to process sub quotes.
- ContractRecordType
    
    This Data Mapper extract step retrieves all active records using the ContractRecordType Data Mapper Interface.
- ExtractGroupQuote
    
    This Data Mapper extract step retrieves all active Web templates using the ExtractGroupQuote Data Mapper Interface.
- ParentContractDetails
    
    This step sets details for the parent contract.
- SubContractDetails
    
    This step sets details for the sub-contracts if the user chooses the two-level option for **Contract Hierarchy Type**.
    
    ![Illustrates the SubContractDetails step UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/asyncos_subcontractdetails2.png)
- SetValues
    
    This step sets the required variables for creating the contract.
    
    ![Illustrates the Set Values Properties UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/asyncos_setvaluesstep.png)
- AsyncQuoteToContract
    
    This step is required and invokes the Apex class **clm\_asyncQuoteToContract** to create the contract.
    
    ![Illustrates the AsyncQuoteToContract Integration Procedure Action Properties UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/asyncos_asyncquotetocontractstep3.png)
- JobSubmitted
    
    This step displays the Contract Id of the contract that is created, and the Apex Job Ids used to create the contract.
    
    ![Illustrates the JobSubmitted Text Properties UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/asyncos_jobsubmittedstep.png)