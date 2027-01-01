---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c26db88aa2839dc8aad482558c4438017219c5e8c378c2763f81cecb2b4062e
title: Verify Identity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_verify_identity_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_verify_identity_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b5422a09d02d3de6539c3b90a4321b63b6bd29df2f230c0c930523b7783ee15
description: How you verify the identity of a caller depends on how your admin has configured the process.
products:
  - Insurance
release: "264"
---
# Verify Identity

How you verify the identity of a caller depends on how your admin has configured the process.

Verify a caller’s identity before processing their requests involving sensitive information, and store details about the interaction. Additionally, if a call is about someone other than the caller, you’re able to perform verification for both people.

1. Click **Phone** from the utility bar.
    
    Your org has a mock integration with the Salesforce Computer Telephone Integration adapter that mimics a call.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    If your organization hasn’t implemented computer telephony integration (CTI), you must first create a blank Engagement Interaction record to access the identity verification flow.
2. Click Login and then click the telephone icon.
3. Click **Accept**.
    
    When you accept a call, an Engagement Interaction record page opens. Depending upon whether the initiating attendee (the caller) is calling from a registered or unregistered number, the Initiating Attendee field in the record page is auto-populated or left empty.
4. Talk to the caller to understand the purpose of the call, then select a reason, and click **Next**.
    
    ![The Verification flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-656a5056-14c8-e9cc-42c1-44c604c84089-en.png)
5. Select who the call is about and click **Next**.
    
    Only when the second-level verification succeeds, process the caller’s request.
    
    - If the call is about the caller, verify the caller’s identity. If verification succeeds, process their request.
    - If the call is about someone else, you have to first verify the identity of the caller.
    - If verification succeeds, you have to verify the identity of the person the caller’s authorized to represent.
6. Select the search type, search for the caller using keywords or available fields, and click **Next**.
    
    ![The Keywords field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-1e98fad2-dff5-c9f3-d71e-d1b3a8384dc8-en.png)
    
    The search type menu enables you to specify which data is to be searched.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    If the call’s about someone else, you have to search for the caller even if the caller’s number was registered.
7. Select the relevant search result and click **Next**.
8. Ask questions to verify the required and additional information.
    
    ![The verification questions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-1c7d8849-8be0-c0ce-d1fd-ade38f6d2a6d-en.png)
    
    For example, your verification process could require asking a caller's account name, birthdate, and driver's license number. The admin configures the questions.
    
    Verification succeeds only if the caller correctly answers all the questions in the required information section and the required number of questions in the additional information section. If the call is about the caller, verification ends here. Upon successful verification, process the caller’s request. If the call is about someone else, you have to now verify the identity of the person the call is about.
9. Select the search type, search for the caller using keywords or available fields, and click **Next**.
    
    The search type menu enables you to specify which data is to be searched.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    If the call’s about someone else, you have to search for the caller even if the caller’s number was registered.
10. Select the relevant search result and click **Next**.
11. Ask questions to verify the required and additional information.
    
    After the user is verified, the [Client 360°](https://help.salesforce.com/s/articleView?id=ind.insurance_know_the_insurance_policy_360_console_omnistudio.htm&release=264.0.0&type=5 "The Insurance Policy 360° Console enables your service agents to manage interactions that streamline common tasks. For example, call service agents can use the Identity Verification feature to search accounts, verify your customers, and improve the overall customer experience.") page for the customer is displayed.