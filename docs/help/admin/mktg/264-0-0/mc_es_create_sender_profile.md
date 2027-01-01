---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc2961297f6b1239099f8fb913a22d54809302fa6bb4ea157a9e7cd7d4c5d99e
title: Create a Sender Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_create_sender_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_sender_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff6155971083bf6852b6c296ac9b0d888a8d2591b9694cffd9f62ef04ea597e5
description: Follow these steps to create a sender profile in Marketing Cloud Engagement Setup.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Sender Profile

Follow these steps to create a sender profile in Marketing Cloud Engagement Setup.

1. In Marketing Cloud Engagement Setup, in the Quick Find box, enter profiles, and then select **Sender Profiles**.
    
    ![Sender Profiles page in Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/mc_marketing_cloud_overview/images/mc_es_create_sender_profile.png)
2. Click **Create**.
3. In the Properties section, specify a name, description, and external key for the send classification. The external key is a unique key that you can use to identify the send classification in API requests.
4. Complete the information in the Sender Information section.
    1. Sender: Select a valid value for the From name and address associated with this sender profile. Use either **Choose from list** or **Use the specified information**. If using specified information, enter the information manually in the From name and From email fields. The status automatically changes to verified when a From address matches the account’s SAP domain. To start the domain verification process, select **Verify**.
    2. From Name: Enter a string or a personalization string for subscriber-specific From names, such as %%owner\_name%%.
    3. From Email: Enter a string or a personalization string for subscriber-specific From email addresses, such as %%owner\_email%%. When using AMPscript, add a verified address as a fallback for the system to use in cases where the addresses in your data extension are unverified. Enhanced Sender Profile allows AMPscript to populate the From email.
5. Select whether to use custom settings or direct forwards in the Custom Reply Mail Management settings. Enter custom settings as necessary to determine how Reply Mail Management processes replies to your email messages.
6. Save your changes.