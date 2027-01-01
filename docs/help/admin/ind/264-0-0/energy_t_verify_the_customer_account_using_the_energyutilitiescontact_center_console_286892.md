---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64a1b9688daa6931b14d10e2fc0d180f79594eb6b8ec812f5ff8b9793fc883a1
title: Verify Customer Accounts in Contact Center Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_verify_the_customer_account_using_the_energyutilitiescontact_center_console_286892.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_verify_the_customer_account_using_the_energyutilitiescontact_center_console_286892.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac755569534ba1ee8c538eaffcb185fc4d75bb0e710eaf5abec3b6bf4f7960f7
description: When a customer calls in about their energy account, verify the customer's account using the Identity Verification feature from the Energy & Utilities Contact Center Console. After you verify the customer's identity, you can help the customer with their questions.
products:
  - Energy and Utilities
release: "264"
---
# Verify Customer Accounts in Contact Center Console

When a customer calls in about their energy account, verify the customer's account using the Identity Verification feature from the Energy & Utilities Contact Center Console. After you verify the customer's identity, you can help the customer with their questions.

The Identity Verification feature allows you to verify the identity of a customer before you share any sensitive information with them. For more information, see [Identity Verification](https://help.salesforce.com/s/articleView?id=ind.fsc_identity_verification.htm&type=5&language=en_US). To use the Identity Verification feature, you must set up [Salesforce Open CTI](https://help.salesforce.com/s/articleView?id=service.cloud_cti_api_overview.htm&type=5&language=en_US).

1. Log in to your Salesforce org.
2. From the App Launcher, search for and launch the Energy & Utilities Contact Center Console.
3. To access **Open CTI Softphone**, click **Phone** and enter your credentials.
4. To begin the Identity Verification process, **Accept** an incoming call in the **Open CTI Softphone**. This creates an Engagement Interaction record.
    
    If the incoming call is from an unverified number, the **Caller Identity Verification** section prompts you to check if the caller is an existing customer. If you click **No**, it opens the Customer Accounts page where you can Add an Account for Energy & Utilities Customers. If you click **Yes**, the **Caller Identity Verification** section displays the verification fields.![Verification prompt for calls from unregistered numbers](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/energy_idv_extistingcustomer_yesno.png)If an existing customer is calling from a registered number, the **Caller Identity Verification** section displays the verification fields.![Verification prompt for calls from registered numbers](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/energy_idv_verificationfields.png)
5. With the caller, verify all the fields in the **Required Verification Information** section and any one field in the **Additional Verification Information** section then click **Next**.
    
    The customer accounts page opens in a sub-tab.