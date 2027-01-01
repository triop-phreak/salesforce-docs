---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 280b16a8306476b94a7020136a6c38a6438aa4df4971b6e66dec38b88cda39ab
title: Automatically Sync the Primary Household Field for Person Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/group_membership_primary_household_synchronization.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.group_membership_primary_household_synchronization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e72fb78043f30ebf55719d8132a96d59dd412389143681368ae8aefdd145c1b3
description: Keep the Primary Household Field accurate on person accounts without manual updates. To populate this field automatically with a person account's primary household account, turn on Primary Household Synchronization. Synchronization looks for changes to a person account's household relationship and updates the field in real time.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Automatically Sync the Primary Household Field for Person Accounts

Keep the Primary Household Field accurate on person accounts without manual updates. To populate this field automatically with a person account's primary household account, turn on Primary Household Synchronization. Synchronization looks for changes to a person account's household relationship and updates the field in real time.

### Required Editions

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, and **Developer** editions of Nonprofit Cloud with the Automatic Household Creation and Naming add-on |

 
| User Permissions Needed |   |
| --- | --- |
| To turn on Primary Household Synchronization: | Admins of Nonprofit Cloud can turn on Primary Household Synchronization. |

Before you set up Primary Household Synchronization, complete these tasks:

- [Turn on Group Membership.](https://help.salesforce.com/s/articleView?id=ind.group_membership_set_up.htm&language=en_US)
- In Setup, under Account Settings, select **Allow users to relate a contact to multiple accounts**.
- [Turn on and configure Automatic Household Naming.](https://help.salesforce.com/s/articleView?id=ind.group_membership_automatic_household_naming.htm&release=264.0.0&type=5 "Keep household account names and greetings accurate and professional as family dynamics change. Define formula-based patterns, and automatically recalculate household names whenever you add, remove, or update members. Household Naming listens for changes to household membership and member details, then recalculates names in real time.").

The Primary Household Field is a lookup field from Contact to Account. When you turn on Primary Household Synchronization, Salesforce automatically updates this value on a person account. Whenever the household relationship changes on an Account Contact Relationship record, the Primary Household Field updates to that person's primary household account.

1. In Setup, in the Quick Find box, search for Household, and select **Household Automation**.
2. Turn on **Primary Household Synchronization**.
3. From the Primary Household Lookup Field list, select a Contact to Account lookup field.
    
    If the list is empty, create a Contact to Account lookup field that users have read and write access to.

Salesforce keeps the Primary Household Field up to date automatically as household relationships change.