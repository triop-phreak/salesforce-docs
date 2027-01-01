---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e5774c6b9f3147b107c9460b824d05d4df3b73b9da19045288ea4d361fad61c
title: Create a Custom Profile for Salesforce My Trust Center Visibility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/create_custom_profile_for_salesforce_my_trust_center_visibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.create_custom_profile_for_salesforce_my_trust_center_visibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05fbf4b10081d7e24a569732475cd09bf58d7ca9c780fda5c606414f208b6714
description: Prevent interactive UI logins and direct API connections to your Salesforce org by configuring profile-level IP restrictions and login hours for users assigned to the Unified Employee license.
products:
  - Cross Cloud
release: "264"
---
# Create a Custom Profile for Salesforce My Trust Center Visibility

Prevent interactive UI logins and direct API connections to your Salesforce org by configuring profile-level IP restrictions and login hours for users assigned to the Unified Employee license.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d2302e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2302e72 ">To create, clone, edit, and delete profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2302e72 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2302e72 ">To manage users and assign licenses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2302e72 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

**Security Controls Overview**

Because Salesforce doesn’t offer a single toggle to disable login at the profile level, apply three complementary security controls to enforce zero access to the org:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2302e124">Security control</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2302e127">Configuration value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2302e130">Enforcement and expected result</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Security control" class="slds-cell-wrap" style="vertical-align:top;" headers="d2302e124 ">Restricted Login IP Range</td>

            <td data-label="Configuration value" class="slds-cell-wrap" style="vertical-align:top;" headers="d2302e127 ">
              <p>Start: 0.0.0.0</p>
              <p style="margin-bottom:0;">End: 0.0.0.0</p>
            </td>

            <td data-label="Enforcement and expected result" class="slds-cell-wrap" style="vertical-align:top;" headers="d2302e130 ">Blocks all routable IP traffic. Login History shows <strong>Failed: Restricted IP</strong>.</td>

          </tr>
          <tr class="">
            <td data-label="Security control" class="slds-cell-wrap" style="vertical-align:top;" headers="d2302e124 ">Zero Login Hours</td>

            <td data-label="Configuration value" class="slds-cell-wrap" style="vertical-align:top;" headers="d2302e127 ">Monday through Sunday: 12:00 AM to 12:00 AM</td>

            <td data-label="Enforcement and expected result" class="slds-cell-wrap" style="vertical-align:top;" headers="d2302e130 ">Restricts the login window to zero minutes, around the clock. Login History shows <strong>Failed: Login
                outside specified hours</strong>.</td>

          </tr>
          <tr class="">
            <td data-label="Security control" class="slds-cell-wrap" style="vertical-align:top;" headers="d2302e124 ">System permissions</td>

            <td data-label="Configuration value" class="slds-cell-wrap" style="vertical-align:top;" headers="d2302e127 ">Deselect <strong>API Enabled</strong> and <strong>API Only User</strong></td>

            <td data-label="Enforcement and expected result" class="slds-cell-wrap" style="vertical-align:top;" headers="d2302e130 ">Revokes REST, SOAP, and Bulk API session authorization across the platform.</td>

          </tr>
        </tbody>
      </table>

**Step-by-Step Implementation Procedure**

1. Create or clone the profile with the Unified Employee license.
    
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Select **New Profile**, or find an existing profile that uses the Unified Employee license and select **Clone**.
    3. Enter these values:
        
        **Existing Profile:** A base profile that uses the Unified Employee license, such as **Unified Employee**.
        
        **User License:** **Unified Employee**
        
        **Profile Name:** My Trust Center Visibility
    4. Save your changes.
    
    Verify that the profile detail page shows **Profile Name: My Trust Center Visibility** and **User License: Unified Employee**.
2. Disable API access.
    
    1. On the **My Trust Center Visibility** profile detail page, select **Edit**. If you use Enhanced Profile View, select **System Permissions** instead.
    2. Deselect **API Enabled**.
    3. Make sure that **API Only User** is deselected.
    4. Save your changes.
    
    In the System Permissions section, neither **API Enabled** nor **API Only User** is selected.
3. Restrict login IP ranges.
    
    1. On the profile detail page, scroll to the **Login IP Ranges** related list.
    2. Select **New**, or select **Add IP Ranges**.
    3. Enter these details:
        
        **IP Start Address:** 0.0.0.0
        
        **IP End Address:** 0.0.0.0
        
        **Description:** Deny all network traffic
    4. Save your changes.
    
    The **Login IP Ranges** related list contains only one entry: 0.0.0.0 to 0.0.0.0.
4. Configure zero login hours.
    
    1. On the profile detail page, scroll to the **Login Hours** related list.
    2. Select **Edit**.
    3. For each day of the week, from Monday through Sunday, set the start and end times to the same value:
        
        **Start Time:** 12:00 AM
        
        **End Time:** 12:00 AM
    4. Save your changes.
    
    The **Login Hours** schedule shows 12:00 AM to 12:00 AM for all seven days.
5. Verify and audit access.
    
    1. Assign a test user record to the Unified Employee license and the My Trust Center Visibility profile.
    2. Open an incognito or private browsing window. Go to your My Domain login URL or your org login page, and try to log in with the test user's credentials. The login is denied.
    3. Attempt a token request or REST API call with an external client, such as cURL. The request is rejected.
    4. From Setup, in the Quick Find box, enter Login History, and then select **Login History**. Confirm that the test attempts show the status **Failed: Restricted IP** or **Failed: Login outside specified hours**.
    5. If you reassigned an active user to this profile, end lingering access. From Setup, in the Quick Find box, enter Session Management, and then select **Session Management**. Revoke any active sessions for the user.
    
    Interactive UI and programmatic API access both fail, and the user can still see the tenant in My Trust Center.