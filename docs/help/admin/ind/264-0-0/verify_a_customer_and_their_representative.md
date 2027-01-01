---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c865488c314f9bfbe0211dfac4f57a702e65168b0a68655676c2a74e37fdb68
title: Verify a Customer and Their Representative
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/verify_a_customer_and_their_representative.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.verify_a_customer_and_their_representative.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e388459b10d5f8e2b3a601124c3f1a493365e56894ba888bff5e450a892b9077
description: Verify a customer’s identity before processing their requests involving sensitive information, and store details about the interaction. If an engagement is about someone other than the customer, you can perform verification for both people.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Verify a Customer and Their Representative

Verify a customer’s identity before processing their requests involving sensitive information, and store details about the interaction. If an engagement is about someone other than the customer, you can perform verification for both people.

When you accept a call over Open CTI or Omni-Channel, an engagement interaction or a voice call record page opens. When you accept an incoming message, a messaging session record page opens. If a customer or their representative is calling or messaging from a registered phone number, the Initiating Attendee field on the record page is auto-populated. If a customer or their representative initiates an in-person engagement, you must create an Engagement Interaction record and then you can verify their identity.

1. From the App Launcher, find and select **Engagement Interactions**.
2. Click **New**.
3. Enter the initiating attendee. This is the account or the contact for the customer who initiated the engagement. If the customer is new, create a lead record.
4. Enter the start date and time for the engagement.
5. Select the channel of communication.
6. Click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/images/icon_note.png)
    
    Note If the engagement is initiated over Open CTI or Omni-Channel, directly start with the next step.
7. Talk to or chat with the customer or the representative to understand the purpose of the engagement, then select a reason and click **Next**.
    
    If the engagement isn't related to confidential information, there's no need to verify the customer or the representative’s identity. Process the customer’s request.
8. Select who the engagement is about and click **Next**.
    
    If the engagement is about the customer, verify their identity. If verification succeeds, process their request. If the engagement is about someone else, you have to first verify the identity of the representative. If verification succeeds, you have to verify the identity of the customer the initiating attendee is authorized to represent. Only when the second-level verification succeeds, process the representative’s request.
9. Select the search type, search for the customer using keywords or available fields, and click **Next**.
    
    The search type menu enables you to specify which data is to be searched.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/images/icon_note.png)
    
    Note If the engagement is about someone else, you have to search for the person initiating the engagement even if their number was registered.
10. Select the relevant search result and click **Next**.
11. Ask questions to verify the required and additional information. Mark the fields as answered by the customer or their representative by clicking either ![image of the check mark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/identity_verification/checkmarkicon.png) or ![image of the cross mark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/identity_verification/crossicon.png).
    
    For example, your verification process could require asking a person’s account name, birthdate, and driver's license number. Your admin configures the questions. Verification succeeds only if the person correctly answers all the questions in the required information section and the required number of questions in the additional information section. If the engagement is about the customer, verification ends here. Upon successful verification, process their request. If the engagement is about someone else, you now must verify the identity of the person the engagement is about.
12. Select the search type, search for the person using keywords or available fields, and click **Next**.
13. Select the relevant search result and click **Next**.
14. Ask questions to verify the required and additional information. Mark the fields as answered by the representative by clicking either ![image of the check mark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/identity_verification/checkmarkicon.png) or ![image of the cross mark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/identity_verification/crossicon.png).

Verification succeeds only if the customer’s representative correctly answers all the questions related to the customer in the required information section and the required number of questions in the additional information section. If verification succeeds, you’re informed to process the representative’s request and you’re redirected to the relevant record page. In the case of the unidentified representative, depending on whether the verification was successful, the Engagement Interaction record is automatically updated. If verification fails, you’re asked to stop processing the representative’s request.