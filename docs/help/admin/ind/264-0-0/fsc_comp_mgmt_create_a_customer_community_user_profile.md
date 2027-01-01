---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 015cbd9ea984ad952fac726fceeaccc5b42f58dd62db64ef37b786d4249f034d
title: Create a Customer Community User Profile for Complaint Intake Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_comp_mgmt_create_a_customer_community_user_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_comp_mgmt_create_a_customer_community_user_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b6e66d5195ce57c9753696e99308f0bbeca581ff5438d39cb8af062d3a17efb
description: To control access to Financial Services Cloud features, create a profile for portal users with the appropriate permissions by cloning a community user profile.
products:
  - Financial Services
release: "264"
---
# Create a Customer Community User Profile for Complaint Intake Process

To control access to Financial Services Cloud features, create a profile for portal users with the appropriate permissions by cloning a community user profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, and Unlimited Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96181e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96181e63 ">To create profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96181e63 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Locate the user profile that maps to your customer community license, and click **Clone**.
3. Enter a name for the cloned profile, for example, Banking Customer Community User, and save your changes.
4. On the Profile Edit page, click **Edit**.
5. Configure these object permissions.
    
     
    | Object | Access level |
    | --- | --- |
    | Decision Matrices | Read |
    | Decision Matrix Columns | Read |
    | Decision Matrix Rows | Read |
    | Decision Matrix Versions | Read |
    | Expression Sets | Read |
    | Expression Set Steps | Read |
    | Expression Set Step Relationships | Read |
    | Expression Set Variables | Read |
    | Expression Set Versions | Read |
    | Omni Data Transformation | Read |
    | Omni Data Transformation Item | Read |
    | Omni Electronic Signature Template | Read |
    | Omni Process | Read |
    | Omni Process Compilation | Read |
    | Omni Process Element | Read |
    | Omni Process Transient Data | Read |
    | Omni UI Card | Read |
    | Financial Account | Read |
    | Document checklist Items | Read |
    | Public Complaint | Read and Create |
6. Save your changes.