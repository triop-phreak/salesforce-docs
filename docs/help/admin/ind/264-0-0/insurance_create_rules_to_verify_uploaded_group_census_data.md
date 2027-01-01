---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 769d15fe660c20ae6f8ac0f1713c0a568f96dc8bc7090bb7bd3a80312a8797e1
title: Create Rules to Verify Uploaded Group Census Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_rules_to_verify_uploaded_group_census_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_rules_to_verify_uploaded_group_census_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9d7ef1bf98f3fd84166f13f3e988fbc103ee6295ce0bcacec805f8971a99103
description: Use triggers and validation rules that identify incomplete and invalid census data. This helps insurance carrier administrators and brokers identify and resolve exceptions efficiently.
products:
  - Insurance
release: "264"
---
# Create Rules to Verify Uploaded Group Census Data

Use triggers and validation rules that identify incomplete and invalid census data. This helps insurance carrier administrators and brokers identify and resolve exceptions efficiently.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important These rules apply to the Group Census Member object in the Salesforce data model.

1. From Setup, in Object Manager, find and select **Group Census Member**. Go to **Triggers**, and then click **New**.
    
    Define triggers that set a record's **Status** based on values in certain standard or custom fields.
    
    For example, define a trigger that sets **Status** to Completed if **Smoker Status** is specified, or to Incomplete if **Smoker Status** is null or blank.
    
    ```json
    trigger ContextExampleTrigger on GroupCensusMember (before insert, before update) {
    
        if (Trigger.isInsert) {
                       for(GroupCensusMember a : Trigger.New) {
                    if (String.isBlank(a.SmokerStatus) || a.SmokerStatus.equals('None')) {
                        a.Status = 'Incomplete';
                    } else {
                        a.Status = 'Completed';
                    }
                }  
                // Process before insert
                 
        }
        else if (Trigger.isUpdate) {
            for(GroupCensusMember a : Trigger.New) {
                    if (String.isNotBlank(a.SmokerStatus) && !a.SmokerStatus.equals('None')) {
                        a.Status = 'Completed';
                    } else {
                        a.Status = 'Incomplete';
                    }
                } 
        }
    }
    ```
    
    ![Trigger rule for the Group Census Member object](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_grpcensusmember_contextexampletrigger.png)
2. From Setup, in Object Manager, find and select **Group Census Member**. Go to **Validation Rules**, and then click **New**.
    
    Define criteria a record must meet before a user can save the record.
    
    For example, define a validation rule that verifies **Full Time Equivalent** is less than 1.
    
    ![Validation Rule editor for the Full Time Equivalent rule](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/gb_validationrule_fte.png)