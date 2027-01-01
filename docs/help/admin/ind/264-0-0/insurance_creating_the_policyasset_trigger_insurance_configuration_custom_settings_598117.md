---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ac1b1134d3e873888c36d3e5bc34e497e2cb58835e89df2a751929469daf9b2
title: Creating the PolicyAsset Trigger Insurance Configuration Custom Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_creating_the_policyasset_trigger_insurance_configuration_custom_settings_598117.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_creating_the_policyasset_trigger_insurance_configuration_custom_settings_598117.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 596793fdcac9a7641d2af9119e6c3ffa0d6698af552b55a411e58c075f078e2f
description: The PolicyAsset trigger supports the automatic creation of the policyholder relationship in a contact center use case. This trigger uses Insurance Configuration Custom Settings rather than a Trigger Setup Custom Setting to turn it on or off.
products:
  - Insurance
release: "264"
---
# Creating the PolicyAsset Trigger Insurance Configuration Custom Settings

The PolicyAsset trigger supports the automatic creation of the policyholder relationship in a contact center use case. This trigger uses Insurance Configuration Custom Settings rather than a Trigger Setup Custom Setting to turn it on or off.

To enable the two Insurance Configuration Custom Settings for the PolicyAsset trigger:

1. From **Setup**, in the **Quick Find** box, enter Custom Settings.
2. Click **Custom Settings**.
3. Click **Manage** next to **Insurance Configuration Settings**.
4. Click **New**.
5. Enter a **Name**.
6. Enter a **Setup Value**.
7. Click **Save**.
    
    Create the Insurance Configuration Custom Setting used to specify the Policy (Asset) record types with the following parameters:
    
    - **Name**: PolicyRecordTypes+<number>
    - **Setup Value**: Asset record type developerNames
        
        _Example_:
        
        **Name**: PolicyRecordTypes1
        
        **Setup Value**: Default,Investment,IndividualLife,PersonalLinesName
        
        You can add Setup Values as applicable, however, the field only allows up to 255 characters. If the values needed exceed 255 characters, you can add additional Insurance Configuration Custom Settings by following the above steps, and changing the number in the name.
        
        _Example_:
        
        **Name**: PolicyRecordTypes2
        
        **Setup Value**: IndividualAnnuity,CommercialLines,IndividualHealth
    
    Create the Insurance Configuration Custom Setting used to specify the relationship type to the Account Master/Detail, lookup field or Contact lookup field with the following parameters:
    
    - **Name**: AccountFieldPolicyRoles+<number> or ContactFieldPolicyRoles+<number>
    - **Setup Value**: fieldName (including nameSpace):relationshipType
        
        _Example_:
        
        **Name**: AccountFieldPolicyRoles1
        
        **Setup Value**: AccountId:Policyholder

You've enabled the PolicyAsset trigger once both Insurance Configuration Custom Settings exist.