---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51fb7915291993e16d2c9fdf093d81682d4b656481b301aaabea2349284a20c2
title: Domain Verification FAQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_domain_verification_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_domain_verification_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5710bdfb96c0fb08e56d2d44e018b8582eb1634bba62cedb36ef2ede0caa905c
description: Review frequently asked questions about Domain Verification in Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Domain Verification FAQ

Review frequently asked questions about Domain Verification in Marketing Cloud Engagement.

- **[How Do I Know If This Change Applies to My Account?](https://help.salesforce.com/s/articleView?id=mktg.mc_es_changes_to_my_account.htm&release=264.0.0&type=5)**  
    Do you send emails from Marketing Cloud Engagement? If you do, this change applies to your account. No matter how you send your messages, there are required actions.
- **[Why Does Marketing Cloud Engagement Require Domain Verification?](https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_domain_verification.htm&release=264.0.0&type=5)**  
    Domain verification ensures that Marketing Cloud Engagement customers can only send email from domains that they’re allowed to send from. Without domain verification, customers could send emails that appear to come from any other domain. Domain verification protects your reputation and the reputations of other customers.
- **[Where Do I Verify Domains and From Addresses?](https://help.salesforce.com/s/articleView?id=mktg.mc_es_verify_from_addresses.htm&release=264.0.0&type=5)**  
    To support different email sending use cases, you can verify domains and From addresses in a few different places.
- **[How Do I Know If My From Addresses Are Verified?](https://help.salesforce.com/s/articleView?id=mktg.mc_es_check_for_verified_from_addresses.htm&release=264.0.0&type=5)**  
    First, check the From Address Management page in Marketing Cloud Engagement Setup to ensure that the From addresses used when sending are verified. Next, verify From addresses in all sender profiles and users.
- **[Does This Feature Apply to Accounts with Authenticated Domains?](https://help.salesforce.com/s/articleView?id=mktg.mc_es_manage_authenticated_domains.htm&release=264.0.0&type=5)**  
    Yes. Click **Verify** and save your changes for From addresses in Account Settings, Users, and Sender Profiles.
- **[Do I Need to Verify a Domain for Every Business Unit?](https://help.salesforce.com/s/articleView?id=mktg.mc_es_manage_business_unit_s_from_addresses.htm&release=264.0.0&type=5)**  
    No, you can copy registered domains to all existing business units. When creating a business unit, recopy the registered domains.
- **[Can I Bulk Upload and Verify From Addresses?](https://help.salesforce.com/s/articleView?id=mktg.mc_es_upload_from_addresses.htm&release=264.0.0&type=5)**  
    Yes. You can import and verify multiple From address in From Address Management in individual accounts.
- **[Do All Verified User Addresses in From Address Management Show in the Send Flow From Name Dropdown?](https://help.salesforce.com/s/articleView?id=mktg.mc_es_using_verified_from_addresses.htm&release=264.0.0&type=5)**  
    No. The send flow From name dropdown displays verified users From addresses when **Add to From Name Dropdown** is selected. The account’s default address in Account Settings also displays.
- **[What Should I Do If an Account Doesn’t Have an Authenticated Domain and I Can’t Access the Inbox of an Email Address?](https://help.salesforce.com/s/articleView?id=mktg.mc_es_from_address_doesn_t_receive_email.htm&release=264.0.0&type=5)**  
    The best option is to use Domain Registration. Register the domain and allow From addresses with that domain to be verified without sending a verification email. If you can’t register the domain, ownership can’t be verified. That From address can’t be used to send email when send restrictions are enforced.
- **[What Should I Do When Account Settings Displays the Wrong SAP or Private Domains?](https://help.salesforce.com/s/articleView?id=mktg.mc_es_wrong_sap_or_pd.htm&release=264.0.0&type=5)**  
    Contact your account executive to resolve this situation.