---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 100fb686059fbe34f7fd2bd0e2ff640e589c44b970f2a9fb70a2989eff1e09c2
title: Create the New Connection Manager Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_create_the_new_connection_manager_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_create_the_new_connection_manager_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a920d8558ca874b80ee088d6c82b120ea698147091a9baf0cc342447147fd2e
description: Clone the Standard User profile to create a New Connection Manager profile, and grant it the permissions needed to manage new utility connection applications.
products:
  - Energy and Utilities
release: "264"
---
# Create the New Connection Manager Profile

Clone the Standard User profile to create a New Connection Manager profile, and grant it the permissions needed to manage new utility connection applications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions with Energy &amp; Utilities - Growth</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d97139e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97139e63 ">To create a profile:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97139e63 ">Manage Profiles</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and select **Profiles**.
2. Find the Standard User profile and click **Clone**.
3. For the profile label, enter New Connection Manager. Leave the API name unchanged.
4. Save your changes.
5. On the New Connection Manager profile, click **Edit**.
6. Under Administrative Permissions, select **ViewSetup**, **ManageEntitlements**, **CustomizeApplication**, and **RunFlow**.
7. Save your changes.

Use this profile for creating standard users.