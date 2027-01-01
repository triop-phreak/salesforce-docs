---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bafbc2fc87a4b2f75aeaa7d5a13567cf84738efb245e6cc419d63fdbcc4a1d10
title: Consent Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_consent_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c6c59cfd538bf81cca379854403c71400d524967d13a6c2f26dd285c24efc82
description: Capture, synchronize, and honor the communication preferences of healthcare professionals across different subscription topics and channels. Use Consent Management to limit outreach to healthcare professionals who have provided consent and stay compliant with data privacy regulations.
products:
  - Life Sciences
release: "264"
---
# Consent Management

Capture, synchronize, and honor the communication preferences of healthcare professionals across different subscription topics and channels. Use Consent Management to limit outreach to healthcare professionals who have provided consent and stay compliant with data privacy regulations.

- **[Consent Management Workflow](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_workflow.htm&release=264.0.0&type=5)**  
    Consent Management records a healthcare professional's communication preferences through a defined save workflow that creates a compliance snapshot, resolves the consent record, and links any proof of consent. Understand this workflow to see what happens each time consent is saved and why a consent record does or doesn't appear on an account.
- **[Consent Management Data Model](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_data_model.htm&release=264.0.0&type=5)**  
    Consent Management uses these objects to capture and store a healthcare professional's communication preferences and the proof behind each consent.
- **[Add a Consent Management Tab to a Record Page](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_add_tab_record_page.htm&release=264.0.0&type=5)**  
    Create a central location to view a healthcare professional’s consent status, subscriptions, and communication preferences.
- **[Manage Subscriptions and Channels](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_manage_subscriptions_channels.htm&release=264.0.0&type=5)**  
    Quickly create a record from an object's homepage that is necessary to use the features within Consent Management.
- **[Set Up Consent Management](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_setup.htm&release=264.0.0&type=5)**  
    Configure how field users capture consent from healthcare professionals (HCPs) for each subscription and its channels. Choose which consent statuses are available, set proof requirements for the desktop site and the mobile app, and filter which subscriptions, disclaimers, and terms appear on the Consent page.
- **[Share Accounts With Field Users](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_share_accounts.htm&release=264.0.0&type=5)**  
    Give users access to accounts so they can work with consent and related account data in Life Sciences Consent Management. Access to consent records depends on Account-Based Sharing and on territory alignment.
- **[Add a Logo to the Consent Page](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_add_logo_consent_capture_screen.htm&release=264.0.0&type=5)**  
    Use static resources to upload a logo or image that you can reference in the Life Sciences Cloud for Customer Engagement app. This logo appears in the signature section when sales reps collect consent from healthcare professionals, helping your organization maintain brand consistency.
- **[Mobile App Configuration for Consent Management](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_database_schema_metadata_cache.htm&release=264.0.0&type=5)**  
    Create object metadata cache configuration for supported Consent Management objects and generate a metadata cache to make sure your sales reps can view and update consents on the Life Sciences Cloud Mobile app.
- **[Send a Confirmation Email](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_send_confirmation_email.htm&release=264.0.0&type=5)**  
    Send a personalized follow-up email to a healthcare professional (HCP) after you capture their consent or signature.
- **[Batch Jobs for Consent Management](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_batch_jobs.htm&release=264.0.0&type=5)**  
    When account and territory mapping is changed, Consent Management batch jobs help in aligning the sharing records for Communication Subscription Consent and Communication Subscription Compliance Snapshot objects.