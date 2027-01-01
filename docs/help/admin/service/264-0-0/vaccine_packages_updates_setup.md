---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b99b14ea3d9bb282abae573d1552ffa4a2267d2f9ddf9486fa9a88db3fcc5a8
title: Set Up Vaccine-Related Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/vaccine_packages_updates_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.vaccine_packages_updates_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00284b6fa657245be5868269030c7b607c224b360d02169cfeb0b32ae95eccc9
description: Set up an Apex job to automatically create consent records for your vaccine eligibility recipients. If you’re using Marketing Cloud Engagement to send updates for vaccine eligibility or health verification, prepare your implementation.
products:
  - Salesforce Platform
release: "264"
---
# Set Up Vaccine-Related Updates

Set up an Apex job to automatically create consent records for your vaccine eligibility recipients. If you’re using Marketing Cloud Engagement to send updates for vaccine eligibility or health verification, prepare your implementation.

- **[Create Consent Records with an Apex Job for Vaccine Eligibility](https://help.salesforce.com/s/articleView?id=service.vaccine_packages_create_consent_records.htm&release=264.0.0&type=5)**  
    With a scheduled Apex job, you can regularly create consent records for the leads that are generated from your vaccine eligibility sign-up form. Simply schedule the job, and it runs at the specified time when you have new leads from the sign-up form.