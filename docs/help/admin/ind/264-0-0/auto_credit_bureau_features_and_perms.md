---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4645d0f51d81529cd88fa4f442671f4efc57c88d8c2d1ede0020f9c9a85f95e
title: Permissions and Features for Credit Bureau Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_credit_bureau_features_and_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_credit_bureau_features_and_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e111522e3a52eaeb6132cb458c39864a32e6d75b0df471d74ef2ab8db58d1c07
description: Review the features that you must enable and the permissions you must assign to use Credit Bureau Records.
products:
  - Automotive
release: "264"
---
# Permissions and Features for Credit Bureau Records

Review the features that you must enable and the permissions you must assign to use Credit Bureau Records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Enable these features and assign the permission sets to the relevant user profiles to get started. Before you enable the features as an admin, make sure you have the Automotive Foundation User permission set assigned to yourself and you have the System Administrator profile.

1. From Setup, in the Quick Find box, enter Automotive, and then select **Automotive Settings**.
2. Turn on Automotive.
3. From Setup, in the Quick Find box, enter Lending, and then select **Lending**.
4. Turn on Vehicle and Asset Lending.
5. Assign the Vehicle and Asset Lending permission set to users to give them access to use the credit bureau objects.
6. Clone and assign the Vehicle and Asset Lending for Partners permission set to partner users to give them access to the credit bureau objects in Experience Cloud sites.
    
    To set up an Experience Cloud site for your [partner](https://help.salesforce.com/s/articleView?id=ind.auto_experience_cloud_partner_user.htm&type=5&language=en_US) users, see [Experience Cloud Setup Checklist in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_experience_cloud_workflow.htm&type=5&language=en_US).
    
    1. From Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets**.
    2. Click **Clone** for the Vehicle and Asset Lending for Partners.
    3. Enter a name and API label and save your changes.
    4. Open the cloned permission set.
    5. Click **Object Settings** in the Apps section.
    6. Click on the following credit bureau objects, click **Edit** and make sure at least the required object permissions are enabled.
        
        - Party Credit Profile Financial Accounts
        - Party Credit Profile Alerts
        - Party Credit Profile Financial Account Activity
        - Party Credit Profile Inquiries