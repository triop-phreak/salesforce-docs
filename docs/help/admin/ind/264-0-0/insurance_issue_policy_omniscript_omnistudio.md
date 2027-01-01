---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9aa43e328307ff6ba82473acae507feeeb66929f439603b9c646faf7095725a6
title: Issue Policy OmniScript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_issue_policy_omniscript_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_issue_policy_omniscript_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1a6bedbb32257f84edd9fef5b5c49fbf0bf58020484862fdbb6f8c022c79166
description: You can launch the Issue Policy OmniScript from the following applications, where it can be accessed by the types of users described.
products:
  - Insurance
release: "264"
---
# Issue Policy OmniScript

You can launch the Issue Policy OmniScript from the following applications, where it can be accessed by the types of users described.

- Broker Portal (Newport)
    
    Brokers and agents
- Interaction Console (Lightning)
    
    Internal insurance agents and call center reps
- Vlocity Admin Lightning Experience (Newport)
    
    - Internal insurance agents
    - Vlocity admins

These OmniScripts now write to the native Financial Services Cloud Insurance Policy object instead of the Asset object. For more information, see [Financial Services Cloud Integration](https://docs.vlocity.com/en/financial-services-catalog-integration.html).

Now let's go through the Issue Policy OmniScript step by step.

First, the OmniScript takes a quote Id and uses the [InsQuoteService:](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__getquotedetail.htm&release=264.0.0&type=5 "Use this service to get all of the quote details as JSON.") getQuoteDetailservice to retrieve the data for the quote the user wants to issue a policy for.

It then displays information about the quote, including the premium price and the term of the insurance policy to be purchased.

![The Confirm quote details screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-5909f753-4bb8-90dc-c0f1-0cca1f25802f-en.png)

Depending on which payment option the user chooses, the step tree on the right changes. The steps a user takes to create payment information changes based on the choices they make. In the following example, the user chose Payment Plan.

![The Payment Plan option selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-3499a93d-5d59-2218-178b-1c71ad262b03-en.png)

![The Choose your Billing Options screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-bd3e3fc4-1616-d2c3-91cb-793dd78ce995-en.png)

After the user chooses Payment Plan and clicks Next, this OmniScript calls another Omniscript named ins/SetupPaymentPlan PaymentPlanSetup1. The PaymentPlanSetup1 OmniScript takes the user through the forms and choices necessary to set up all their payment information for the policy.

![The email option selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-528e67bc-b90c-0012-8f09-e94feb333bd8-en.png)

![The Select your Payment Frequency screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-9f79f2f7-7441-68ca-49cb-fe054c93f2b0-en.png)

![The Enter payment details screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-656894a5-08f4-d932-1261-0dfeec37d444-en.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

To make it easy to test this functionality, we use a Lightning Web Component built to integrate with Braintree. Braintree lets us either add testable credit card numbers or click Next. The OmniScript sees the payment inputs as valid and lets the user go on to the next step.

You can remove or modify the Braintree Lightning Web Component if you clone and use this OmniScript in a production environment.

![The Set up your Payment Method screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-370d9c4a-7729-33c8-2326-7d7277c09fd0-en.png)

After the payment is authorized, the IssuePolicy OmniScript calls the [InsPolicyService: createUpdatePolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createupdatepolicy.htm&release=264.0.0&type=5 "Use this service to create a new insurance policy or to update an existing policy with new information.") service to create the policy record.

An Omnistudio Data Mapper Extract action reads the policy record, and the OmniScript displays a confirmation that the policy is active.

![The Policy Confirmation screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-3d7bd7fb-7038-e168-c85c-a532cb71bab6-en.png)

**Now let's go through the same flow, with the user making different choices.**

In the same Confirm Quote Details page at the beginning of the previous flow, the user chooses Pay in Full.

![The Confirm quote details screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-f6edd68d-4d83-f71e-e05a-9493f782565e-en.png)

Then the user chooses the Electronic Check option as their payment method. This OmniScript calls another Omniscript named ins/IssuePayment1. The IssuePayment1 OmniScript takes the user through the forms and choices necessary to get all their payment information to pay for the policy right now.

The user can choose Credit Card or Electronic Check. In this example, the user chose Electronic Check.

![The Electronic Check option selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-d5ab0d6b-635d-9caa-b0a5-e66263d328f8-en.png)

The IssuePayment1 OmniScript integrates with an ACH system to take the customer's bank account information and authorize the payment.

![The Bank Account Details screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-91cb49db-8aa6-c3d0-03a0-0bdb4f8b7ab4-en.png)

![The Payment Authorization screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-e91da347-ff77-d463-d1f7-7d295fb8af61-en.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

The achAuthorization step in the IssuePayment1 OmniScript is set up to accept and authorize test data.

You can modify this step in the OmniScript you create or extend.

After the payment is authorized, the IssuePolicy OmniScript calls the [InsPolicyService: createUpdatePolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createupdatepolicy.htm&release=264.0.0&type=5 "Use this service to create a new insurance policy or to update an existing policy with new information.") service to create the policy record.

A Data Mapper Extract action reads the policy record, and the OmniScript displays a confirmation that the policy is active.

![The Policy Confirmation screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-b242ba21-88c0-0e05-2b0d-e674632a3982-en.png)