---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6ba8dc91634b5b91fcfdf52d6832c58e7379fe5c6bee859f0f5d72fec1ccb97
title: Configure User Profile Permissions for Financial Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_enable_advisor_profile_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_advisor_profile_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 833eae777fa5a315ad27040c7cec25a50c4a1dd0bebd482842511e7b7b14becf
description: Enable the required permissions and field-level security settings for the user profiles you created, including the System Administrator profile.
products:
  - Financial Services
release: "264"
---
# Configure User Profile Permissions for Financial Services

Enable the required permissions and field-level security settings for the user profiles you created, including the System Administrator profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Make edits to the profiles that you created or cloned, not to the Standard User profile. The Standard User profile doesn’t have access to Financial Services features.

1. From Setup, enter Profiles in the Quick Find box, and then select **Profiles**.
2. Click **Advisor**:
    1. In the Field-Level Security section, select **View** next to **Task**. Edit the task, and enable read access for the Type field.
    2. In the Field-Level Security section, select **View** next to **Event**. Edit the event, and enable read access for the Type field.
    3. In the Record Type Setting section, verify the Events defaults to Advisor Event, Leads defaults to Person Referrals, Opportunities defaults to Opportunity (Wallet Share), and Tasks defaults to Advisor Task.
    4. In the Administrative Permissions section, enable the **View Dashboards in Public Folders** and **View Reports in Public Folders** permissions.
    5. In the General User Permissions section, enable the **Drag-and-Drop Dashboard Builder**, **Edit Case Comments**, **Import Leads**, **Manage Cases**, **Manage Leads**, **Transfer Cases**, **Transfer Leads**, and **View My Team’s Dashboards** permissions.
3. Click **Personal Banker**:
    1. In the Field-Level Security section, select **View** next to **Task**. Edit the task, and enable read access for the Type field.
    2. In the Record Type Setting section, for Standard Record Type Settings, ensure that Leads defaults to Person Referrals, Opportunities include the Opportunity (Wallet Share), and defaults to General, and Task is set to Master.
    3. In the Record Type Setting sections, for Customer Record Type Setting, verify whether Billing Statements include Credit and Debit, and defaults to Credit.
4. Click **System Administrator**:
    1. In the Field-Level Security section, select **View** next to **Task**. Edit the task, and enable read access for the Type field.
    2. In the Record Type Setting section, ensure that Events defaults to Advisor Event, Leads defaults to Person Referrals, Opportunities defaults to Opportunity (Wallet Share), and Tasks defaults to Advisor Task.