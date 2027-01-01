---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2807e2516582f5ed9d79b0385c809f093631f0bd3ab6fa76849fa786bc69225
title: Create Occasion Rules and Regulations for an Occasion Setting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/safety_cloud_occasion_settings_rules_reg.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.safety_cloud_occasion_settings_rules_reg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45f741719b50fd0acd39cf3cd2485e774002fc475e064b0d1bcf81965ac5a52d
description: Use the Occasion Rules & Regulations that come with Safety Cloud to stipulate which verification methods and vaccination and testing time ranges are acceptable for Health Verification. You can also configure your own Occasion Rules & Regulations based on event-specific requirements.
products:
  - Salesforce Platform
release: "264"
---
# Create Occasion Rules and Regulations for an Occasion Setting

Use the Occasion Rules & Regulations that come with Safety Cloud to stipulate which verification methods and vaccination and testing time ranges are acceptable for Health Verification. You can also configure your own Occasion Rules & Regulations based on event-specific requirements.

Before you can create Occasion Rules and Regulations, you must create an Occasion Setting.

Complete these steps to create the rules and regulations for Health Verification.

1. Create Occasion Rules & Regulations for a proof of vaccination Health Verification method.
    1. From Occasion Setting, go to Occasion Rules & Regulations, and click **New**.
    2. For the Verification Method, select **Proof of vaccination**, **Health Card QR code**, and **Unable to Verify**.
    3. Enter a numerical value in Days Vaccine Required Prior to Event.
    4. Save your changes for the rules and regulations.
    5. Save your Occasion Setting changes.
2. Create Occasion Rules & Regulations for a negative Covid-19 test Health Verification method.
    1. From Occasion Setting, go to Occasion Rules & Regulations, and click **New**.
    2. For the Verification Method, select **Negative COVID-19 Test**, **Health Card QR code**, and **Unable to Verify**.
    3. Enter a numerical value in **Days Test Valid Before Event**.
    4. Save your rule and regulation changes.
        
        The Occasion Rule & Regulation is displayed on the Occasion Rule & Regulation field.
    5. Save your Occasion Setting changes.
3. Create Occasion Rules & Regulations for a positive Covid-19 test with recovery Health Verification method.
    1. From Occasion Setting, go to Occasion Rules & Regulations, and click **New**.
    2. For the Verification Method, select **Positive Covid-19 Test with Recovery** and **Unable to Verify**.
    3. Enter a numerical value in **Days Antibody Test Valid Before Event**.
    4. Save your rule and regulation changes.
        
        The Occasion Rule & Regulation is displayed on the Occasion Rule & Regulation field.
    5. Save your Occasion Setting changes.

![Screenshot of rules and regulation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-vaccine_cloud-264-0-0-production-enus/efba81cf-4df2-478b-9074-4524c9b354ed/vaccine_cloud/images/safety_cloud_img_rules_and_reg.png)