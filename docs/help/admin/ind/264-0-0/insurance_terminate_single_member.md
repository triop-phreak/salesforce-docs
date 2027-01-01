---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9512dda268f5e90ae66a7ed08261977e2cb08a22c06f184e3f74df78fe6c7c3d
title: Terminate a Policy for a Single Member
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_terminate_single_member.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_terminate_single_member.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51569b0611b1c527c1c03cca6b2bdab4cc2b6ec8db393780affb044d922590e7
description: Terminate policies of primary members and associated dependents individually in the middle of a contract. Get notified when the termination is completed and receive a list of errors if termination couldn't be completed.
products:
  - Insurance
release: "264"
---
# Terminate a Policy for a Single Member

Terminate policies of primary members and associated dependents individually in the middle of a contract. Get notified when the termination is completed and receive a list of errors if termination couldn't be completed.

1. From the Mid-Term Adjustments tab on the Account page, click **Terminate Member**.
2. Search for the member policy you want to terminate, and then click **Enter**.
    
    The member details and all the associated active policies appear. If there are no active policies associated with that member, a message appears stating that there are no active policies that exist for that member.
3. Enter a **Termination Date**, and then click **Terminate**.
    
    ![Terminate Member dialog box with member name entered in the Search field and the Terminate button highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/s-t/single_terminate.png)
4. Click **Confirm & Terminate**.
    
    ![Terminate Member dialog box with the Confirm & Terminate button highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/s-t/single_terminate_confirmation.png)
    
    In the background, the `InsPolicyService:cancelPolicy` service cancels all the policies associated with the member. To learn about other tasks the service performs, see [InsPolicyService:cancelPolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__cancelpolicy.htm&release=264.0.0&type=5 "Use this service to cancel an existing insurance policy.").
    
    When you initiate the termination process for another member, both of the tasks run asynchronously.