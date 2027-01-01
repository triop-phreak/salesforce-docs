---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5774ffe18c34d984b36db0e02f750efcc52143ea478e072329787a72b68b7fd
title: Grant Access to Vlocity Record Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_grant_access_to_vlocity_record_types_26913.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_grant_access_to_vlocity_record_types_26913.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c770dd10253540c35402a50965188bf358aafa6560bf8874f7872fc07c0929d2
description: For users to view or create accounts, contacts, contracts, assessment questions, benefit case party relationships, households, operating hours and exceptions, and calculation procedures, they must have access to Vlocity record types.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Grant Access to Vlocity Record Types

For users to view or create accounts, contacts, contracts, assessment questions, benefit case party relationships, households, operating hours and exceptions, and calculation procedures, they must have access to Vlocity record types.

For users to view or create billing, billing aggregator, business, consumer, service, and service aggregator accounts, and billing and service cases, they must have access to Vlocity record types.

Vlocity includes record types for Accounts, Contacts, Households, Policies, and Insured Items.

- Accounts: Standard Account, Group, Carrier, Agency / Brokerage
- Contacts: Contact, Producer
- Households: Household, Group
- Policies: Default, Commercial Lines, Personal Lines, Individual Life, Individual Annuities
- Insured Items: Animal, Business Operation, Crop, Livestock, People, Property, Vehicle, Watercraft

To grant access to Vlocity record types:

1. From Setup, type User in the Quick Find box and click **User Management Settings**.
2. Set the Enhanced Profile User Interface option to **Enabled**.
3. From Setup, type Users in the Quick Find box and click **Profiles**.
4. Find the profile for the users and click the profile name.
5. On the Profile Overview page, in the Apps section, click **Object Settings**.
    
    ![The Object Settings link is on the Profile page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_userprofiles_objectsettings.jpg)
6. In the All Object Settings table, click **Accounts**.
7. Click **Edit**.
    
    ![On the Account: Record Types and Page Layout Assignments table, most of the Assigned Record Types are checked, and Billing is the default.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_userprofiles_recordtypesettings.jpg)
8. In the Account: Record Types and Page Layout Assignments table, select only the record types that the profile can access.
9. Select a **Default Record Type**.
10. Click **Save**.
11. Go back to the Profile Overview page.
12. Repeat steps 1 through 6 for the following objects:
    
    - Accounts
    - Assessment Questions
    - Benefit Case Party Relationships
    - Cases
    - Contacts
    - Contracts
    - Households
    - Insured Items
    - Operating Hours and Exceptions
    - Policies
    - Vlocity Calculation Procedures