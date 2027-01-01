---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d364714c93fce5f97a01372f62b6f63533cd150333afbb3337d9a2361aebe84d
title: Enable Program Management Console Features Admin Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_set_up_licenses_pmc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_set_up_licenses_pmc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 193f7b1f5e0bf033b95862f75bb605871786a1916887ac20f34ebe29c673d98a
description: Enable features and permissions for Program Management Console.
products:
  - Energy and Utilities
release: "264"
---
# Enable Program Management Console Features Admin Permissions

Enable features and permissions for Program Management Console.

### Required Editions

Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, Performance, Unlimited, and Developer Editions</td></tr></tbody></table>

Before You Begin

Set up the licenses for Clean Energy Programs so that users have access to the objects in the Clean Energy Program Management data model. See [Set Up Licenses for Clean Energy Programs](https://help.salesforce.com/s/articleView?id=ind.energy_set_up_licenses_for_clean_energy_programs.htm&language=en_US).

Complete these tasks to set up licenses for Program Management Console:

1. Enable Outcome Management.
    
    To learn more, see [Outcome Management](https://help.salesforce.com/s/articleView?id=ind.outcome_management.htm&type=5&language=en_US).
    
    1. From Setup, in the Quick Find box, enter Outcome Management, and then select **Outcome Management Settings**.
    2. Turn on **Create and manage outcomes, indicators, and impact strategies**.
    3. Assign the Outcome Management permission set to users.
2. Enable Program and Benefit Management.
    1. From Setup, in the Quick Find box, enter Program and Benefit Management, and then select **Program and Benefit Management Settings**.
    2. Turn on **Create and manage your programs, benefits, and goals**.
3. Assign permission sets to the System Administrator user.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Click the user assigned to the System Administrator profile.
    3. In Permission Set Assignments, click **Edit Assignments**.
    4. From Available Permission Sets, move these permission sets to Enabled Permission Sets:
        
        - Program and Benefit Management Access
        - EAndU Cloud Program Access
        - EAndU Cloud Usage Impact Access
        - Outcome Management
        - Omnistudio Admin
        - Product Catalog Management Designer
        - Data Pipelines Base User
        - CRM Analytics Plus Admin
        - Rule Engine Designer
        - Action Plans
    5. Save your changes.
4. Grant Flow Access to Community Users
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. From the Profiles list, select **Energy Self Service Customer Community User**.
    3. Under Apps, click **App Permissions**.
    4. Click **Edit**.
    5. Select **Run Flows**, then save your changes.