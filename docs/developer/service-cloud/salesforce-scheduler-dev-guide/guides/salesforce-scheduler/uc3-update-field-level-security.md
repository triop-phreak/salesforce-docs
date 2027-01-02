---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba6b9b1a720e7e3344948af342e84f73e8750012912052a987d898430dd829e7
title: Update Field Level Security for Multi-Resource Scheduling
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/uc3-update-field-level-security.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc3-update-field-level-security.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12d6c9a3f00260b66cf252054f5aeaf36034b527dacadf0edafec6a52f9d0c9c
products:
  - Scheduler
---

# Update Field Level Security for Multi-Resource Scheduling

Update the field-level security settings for the Primary Resource field on the Assigned Resource object for user profiles that need to access multi-resource scheduling.

1.  From Setup, open **Object Manager**.

2.  Click **Assigned Resource** to open it.

3.  Click **Fields & Relationships**, and then select **Primary Resource**.

4.  Click **Set Field-Level Security**.

5.  Select the **Visible** checkbox for all profiles that need access to multi-resource scheduling in Salesforce Scheduler, including the System Administrator.

6.  Save your changes.


