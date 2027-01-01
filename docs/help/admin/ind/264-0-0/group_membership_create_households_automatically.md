---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b981f9ceb7ed666516abb8c3d46eb669fac860ce73da68bfdb8638f75cbf3864
title: Create Households Automatically
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/group_membership_create_households_automatically.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.group_membership_create_households_automatically.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f280add141f26638ec805a9985cf4715530d65a2c7830ac6d0a8a310cd7ae5a
description: Create household accounts for person accounts without writing custom code. Turn on Automatic Household Creation, and then use the Create Households for Person Accounts invocable action to control when Salesforce creates households.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Households Automatically

Create household accounts for person accounts without writing custom code. Turn on Automatic Household Creation, and then use the Create Households for Person Accounts invocable action to control when Salesforce creates households.

### Required Editions

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, and **Developer** editions of Nonprofit Cloud with the Automatic Household Creation and Naming add-on |

 
| User Permissions Needed |   |
| --- | --- |
| To turn on Automatic Household Creation: | Admins of Nonprofit Cloud can turn on Automatic Household Creation. |

Before you automatically create households, complete these tasks:

- [Turn on Group Membership.](https://help.salesforce.com/s/articleView?id=ind.group_membership_set_up.htm&language=en_US)
- In Setup, under Account Settings, select **Allow users to relate a contact to multiple accounts**.

The Create Households for Person Accounts invocable action creates household accounts, party relationship groups, and account contact relations based on conditions that you define. After you turn on Automatic Household Creation, add the action to a flow, or call it from Apex or REST API, to complete setup.

1. In Setup, in the Quick Find box, search for Household, and under Group Membership select **Household Automation**.
2. Turn on **Automatic Household Creation**.
    
    If either of these statements is true, Automatic Household Creation uses a default name format:
    
    - You didn't turn on Automatic Household Naming.
    - You don't have an active household naming template that sets the `Account.Name` field as the destination.
    
    In these cases, the auto-generated household name format is `{LastName} Household`.
3. To assign a record type to the households that the action creates, in the Household Account Record Type section, select a record type.
4. Add the Create Households for Person Accounts invocable action to a flow, or call it from Apex or REST API.

Salesforce creates households for person accounts whenever the invocable action runs.