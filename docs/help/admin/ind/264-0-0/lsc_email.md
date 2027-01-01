---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 462433bbddfffcf594099f6c4016d275a54267ba4f8aad543012cd23e05ada7f
title: Emails and Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 111ae1afebbf9611a761e5e62fb5c4b74d09b89a0e5b5ae50aa9455c87f8a5e9
description: Configure email templates and fragments that streamline email communication between sales reps and healthcare professionals (HCPs). Manage and capture consent to help make sure that your organization meets relevant compliance requirements, and monitor email analytics to optimize campaign performance. Sales reps can send emails to HCPs by using preapproved templates throughout Life Sciences Cloud for Customer Engagement and the Life Sciences Cloud mobile app.
products:
  - Life Sciences
release: "264"
---
# Emails and Templates

Configure email templates and fragments that streamline email communication between sales reps and healthcare professionals (HCPs). Manage and capture consent to help make sure that your organization meets relevant compliance requirements, and monitor email analytics to optimize campaign performance. Sales reps can send emails to HCPs by using preapproved templates throughout Life Sciences Cloud for Customer Engagement and the Life Sciences Cloud mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Unlike standard Salesforce email templates, Life Sciences email templates include reusable fragments. Fragments provide a controlled framework for sales reps to send emails that are personalized, adherent to industry standards, and aligned with brand strategy.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important To send email from Salesforce, Life Sciences Emails requires domain-level and user-level email verification. Email delivery fails if either the user's email address or the email-sending domain is unverified. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&language=en_US).

- **[Get Your Org Ready for Emails](https://help.salesforce.com/s/articleView?id=ind.lsc_email_get_ready.htm&release=264.0.0&type=5)**  
    Before you get started with email administration, complete a few tasks to prepare your org for email features.
- **[Mobile App Configuration for Emails](https://help.salesforce.com/s/articleView?id=ind.lsc_email_dbschema_metadata.htm&release=264.0.0&type=5)**  
    Set up object metadata cache configurations for the supported Life Sciences email objects. Generate a metadata cache to package the object schema configuration that the Life Sciences Cloud mobile app uses for online and offline access. This configuration defines how the mobile app fetches and stores the necessary metadata when a network connection is unavailable.
- **[Configure Email Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_email_settings.htm&release=264.0.0&type=5)**  
    Customize the behavior of email templates and the email queue, and define how field users can use email templates in the field. Optimize email delivery, tracking, and consent management. For granular control, apply settings for the entire org, for certain profiles, or for specific users.
- **[Manage Email Templates](https://help.salesforce.com/s/articleView?id=ind.lsc_email_manage_templates.htm&release=264.0.0&type=5)**  
    Create and manage the email templates that you want your sales reps to use in the field. Link email templates and their fragments to specific products or align them with specific territories so that they’re available to the right users.
- **[Schedule Email Jobs](https://help.salesforce.com/s/articleView?id=ind.lsc_email_schedule_jobs.htm&release=264.0.0&type=5)**  
    Email jobs enable efficient and timely large-scale communication with healthcare professionals (HCPs) and healthcare organizations (HCOs). Schedule jobs to send emails at specific times or intervals. Track email status and collect engagement metrics for sent emails.
- **[Monitor and Manage the Email Queue](https://help.salesforce.com/s/articleView?id=ind.lsc_email_queue.htm&release=264.0.0&type=5)**  
    Get an administrative view into the flow of emails. Monitor and manage emails that were sent recently or are awaiting delivery.
- **[Use a Third-Party Email Service](https://help.salesforce.com/s/articleView?id=ind.lsc_email_use_third_party_service.htm&release=264.0.0&type=5)**  
    The Life Sciences Customer Engagement managed package includes the EmailQueueProcessor Apex interface to integrate with a third-party email service provider and handle email operations. Create an Apex class that implements the EmailQueueProcessor interface.