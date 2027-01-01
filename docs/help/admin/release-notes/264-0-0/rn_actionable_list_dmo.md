---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1a321acd6ef3cdf30549d584ec91cecfe091a8276f0cf8e36fdac5fdd546efa
title: Build Targeted Client Lists with Data Model Objects (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_actionable_list_dmo.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_actionable_list_dmo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1161c8d741b8a76133b026058904ed2f5b6168f8e9a8093c862e9f20af6d3f4f
description: Build actionable lists to group similar client profiles and act on new opportunities. Filter directly on unified data from Data 360 data model objects (DMOs), combining CRM fields with external data such as cash balances, marketing engagement scores, and purchase history in one list. External field values are used only for filtering and are never written to CRM records. Your CRM stays clean while advisors identify high-value opportunities faster.
products:
  - Cross Cloud
release: "264"
---
# Build Targeted Client Lists with Data Model Objects (Generally Available)

Build actionable lists to group similar client profiles and act on new opportunities. Filter directly on unified data from Data 360 data model objects (DMOs), combining CRM fields with external data such as cash balances, marketing engagement scores, and purchase history in one list. External field values are used only for filtering and are never written to CRM records. Your CRM stays clean while advisors identify high-value opportunities faster.

**Where:** This change applies to Lightning Experience in Enterprise, Professional, Starter, and Unlimited editions with Agentforce Financial Services, and requires Data 360 and the Industry Sales Excellence permission set license.

**Who:** To configure the data model objects, admins need the Data 360 Architect permission set. To create actionable list definitions, admins need Data 360 User and Actionable Segmentation Admin permission sets. Advisors creating and working with lists need Data 360 User and Actionable Segmentation List Manager permission sets.

**Why:** Actionable List with Data 360 gives advisors and admins more direct control over how client lists are built and maintained. With this feature, they can:

- Filter directly on DMO data instead of a prebuilt segment, so advisors aren't limited by the lower list-volume cap tied to segment-based lists.
- Combine CRM and DMO fields side by side in one filter, instead of relying on an admin to prebuild a segment for every use case.
- Refresh a list on demand to pull the latest Data 360 data and update list membership automatically.
- Assign members to users, record owners, or queues to match your territory and outreach structures.
- Track advisor progress through custom, color-coded workflow statuses, such as To Contact, Contacted, and Re-engaged.

**How:** From Setup, go to the **Actionable List with Data 360 Data Model Objects Settings** page, and turn on **Actionable List with Data 360 Data Model Objects**. Click **New**, and then select **Data Space** | **Data Model Object**. Set a name, choose a CRM source object (Account or Contact), and configure the display fields, primary key mapping, and member statuses.

To build a list, from the App Launcher, open **Actionable Lists**, click **New**, and select **Data 360 Data Model Objects** as the source, alongside the existing Data 360 segment option. After you choose a definition and name the list, build filters, select matching or specific records, preview CRM and Data 360 columns together, set a default status, and save your changes. Click **Refresh** on any saved list to update membership with the latest Data 360 data.

#### See Also

- [_Salesforce Help_: Actionable Segmentation Overview (FSC)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_actionable_segmentation.htm&language=en_US)
- [_Salesforce Help_: Create a Custom Data Model Object](https://help.salesforce.com/s/articleView?id=data.c360_a_create_custom_data_model_object.htm&language=en_US)
- [_Salesforce Help_: Data Streams in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_streams.htm&language=en_US)