---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 496da6ee2331d158150f1b84af2268f24e01563e72cfe4767a7e329a60be2a18
title: Modify the Displayed Fields for Household Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_modify_the_displayed_fields_for_household_members_32786.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_modify_the_displayed_fields_for_household_members_32786.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba48ef0f40fe7df3dad34bf5e23f36bb10618765a1892be5938f4cd5fde8cb2d
description: In a Household record, you can view field data from the other household members' Contact records.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Modify the Displayed Fields for Household Members

In a Household record, you can view field data from the other household members' Contact records.

![Household contacts related list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_household_contacts.png)

Use field sets to modify which fields are displayed. You cannot modify the Primary, Full Name, and Role fields.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Editing field sets is not supported in Lightning Experience. You must edit field sets in Salesforce Classic.

To modify the displayed fields for household members:

1. From Setup, in the **Quick Find** box, enter Field Sets.
2. Under Contacts, click **Field Sets**.
3. Next to Household Member, click **Edit**.
4. Drag fields from the palette to the **In the Field Set** list in the sequence in which they should be displayed.
5. Click **Save**.