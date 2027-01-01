---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bd3fca20475a77f2f11e2681ee69e3c114d32888e74d7200e129bc12c253536
title: Set Up Person Accounts to Represent Health Cloud Members and Patients
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_person_account_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_person_account_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2bae9b9bfddd33d2d5124ca69a777d46e0eeea788f0ddcc9ffd9edd87684cea
description: Person accounts store information about specific people by combining certain account and contact fields into a single record. In Health Cloud, always model your patients or members as person accounts. You can’t fully use Health Cloud functionality if you don’t model your patients and members as person accounts. We also strongly recommend person accounts for providers who are their own independent entity with practicing rights at a number of locations.
products:
  - Health
release: "264"
---
# Set Up Person Accounts to Represent Health Cloud Members and Patients

Person accounts store information about specific people by combining certain account and contact fields into a single record. In Health Cloud, always model your patients or members as person accounts. You can’t fully use Health Cloud functionality if you don’t model your patients and members as person accounts. We also strongly recommend person accounts for providers who are their own independent entity with practicing rights at a number of locations.

- **[Enable Contacts to Relate to Multiple Accounts](https://help.salesforce.com/s/articleView?id=ind.enable_shared_contacts.htm&release=264.0.0&type=5)**  
    Relate a single contact to multiple accounts so you can easily track the relationships between people and organizations. For example, a care provider who is represented as a contact can be related to an organization's primary account as well as to a patient’s person account record.
- **[Enable Person Accounts for Use in Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_admin_enable_person_account_in_salesforce.htm&release=264.0.0&type=5)**  
    Enable person accounts so that you can use them to represent patients, members, and providers in your Health Cloud org.
- **[Create Page Layouts and Record Types for Patients and Providers](https://help.salesforce.com/s/articleView?id=ind.admin_person_account_page_layout.htm&release=264.0.0&type=5)**  
    Create multiple record types to offer different business processes, picklist values, and page layouts to different users. For example, differentiate your patient records from your provider records by creating a record type for patient accounts and a record type for provider accounts. You can configure page layouts and assign them to each record type to show different data for your patient versus your provider.

#### See Also

- [Types of People in Health Cloud](https://help.salesforce.com/s/articleView?id=ind.admin_patient_records.htm&release=264.0.0&type=5 "At its core, healthcare is focused on patients or members. But every patient or member is surrounded by a team of people who support them. Health Cloud provides a 360-degree view of the patient or member that includes their primary care physician, additional care team members such as physical therapists and family members, and even medical supply companies.")