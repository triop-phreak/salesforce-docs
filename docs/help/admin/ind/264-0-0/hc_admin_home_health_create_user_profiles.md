---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 028af54ee0b2cd655875b14d0a0a9c5e22bc05f7a2398a86c276890858121272
title: Create Profile and User Records for Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_create_user_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_user_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce8755ca5433bc9354ecfd606a2f8ae2e8e881cbf566795f30756cf2e955f311
description: Users with different roles work on different aspects of Home Health. Schedulers work desk jobs and schedule visits for home healthcare services. Care resources work in the field and visit patient homes to provide care for patients. Based on the access to clinical data, you can further classify care resources as clinicians and caregivers. Based on your organization’s roles and personas, set up profiles for these users.
products:
  - Health
release: "264"
---
# Create Profile and User Records for Home Health

Users with different roles work on different aspects of Home Health. Schedulers work desk jobs and schedule visits for home healthcare services. Care resources work in the field and visit patient homes to provide care for patients. Based on the access to clinical data, you can further classify care resources as clinicians and caregivers. Based on your organization’s roles and personas, set up profiles for these users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health Add-On, Partner Community Add-On, and Partner Community Login Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53981e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53981e63 ">To create profiles and users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53981e63 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and select **Profiles**.
2. Set up a profile for the scheduler persona.
    1. Click **New Profile**.
    2. For **Existing Profile**, select **Standard User**.
    3. Enter a name for the profile and click **Save**.
    4. Click **Edit**.
    5. In the General User Permissions section, select **Run Flows**. Grant users the Run Flows permission to take action on a task that includes a flow.
    6. In the Tab Settings section, set the Group Visit object to **Default On**.
    7. Save your changes.
    8. Create user accounts for schedulers.
3. Set up a profile for the caregiver persona.
    1. Click **New Profile**.
    2. For **Existing Profile**, select **Partner Community User**, **Partner Community Login User**, or **Standard Platform User**.
    3. Enter a name for the profile and click **Save**.
    4. Click **Edit**.
    5. In the General User Permissions section, select **Run Flows**.
    6. Save your changes.
    7. Create user accounts for caregivers based on the selected profile.
        
        - If you create a profile based on the Standard Platform User profile, create user accounts for caregivers and assign the Salesforce Platform user license.
        - If you create a profile based on the Partner Community User or Partner Community Login User profile, create contacts and associate them with the corresponding partner account. These contacts are the partner user accounts for caregivers.
4. Set up profiles for the clinician and care coordinator persona.
    1. Click **New Profile**.
    2. For **Existing Profile**, select **Standard Platform User**.
    3. Enter a name for the profile and click **Save**.
    4. Click **Edit**.
    5. In the General User Permissions section, select **Run Flows**.
    6. Save your changes.
    7. Create user accounts for clinicians and care coordinators, and assign the Salesforce Platform user license.

The profiles and user accounts for all user personas are ready.