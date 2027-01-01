---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09d3c1175da7cf37e6140b37f2ff454a93aed8858bff093fdeaaca4c6f0800bf
title: Configure Assessment Access for Authenticated Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_assessments_permission_authenticated_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_permission_authenticated_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbc08f10babb7594a4ecac4a7bdcfadd686890475e8055f525b972f0593de5cb
description: Create a profile and user record for external users who log in to an Experience Cloud site and access assessments. Then create and assign the permissions required to access assessments.
products:
  - Health
release: "264"
---
# Configure Assessment Access for Authenticated Users

Create a profile and user record for external users who log in to an Experience Cloud site and access assessments. Then create and assign the permissions required to access assessments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and Health Cloud Customer Community or Health Cloud Customer Community Plus license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121949e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121949e60 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121949e60 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create a profile that grants authenticated users access to assessments.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Next to the Customer Community Plus User, click **Clone**.
    3. Name the profile.
    4. Save your changes.
    5. In the new profile, edit Standard Object Permissions for assessment objects.
        
         
        | Object | Basic Access |
        | --- | --- |
        | Assessments | Read, Create |
        | Assessment Questions | Read |
        | Assessment Question Responses | Read, Create, Edit |
        | Assessment Question Versions | Read |
        | Omni Processes | Read |
        | Omni Process Compilations | Read |
        | Omni Process Elements | Read |
        | Omni Process Transient Data | Read |
    6. To show prefilled assessment questions to authenticated users, select the Run Decision Tables general user permission.
    7. Save your changes.
2. Create a user record for authenticated users who log in to an Experience Cloud site and access assessments.
3. Assign the cloned profile to the user record.
4. Create an Industries Assessment Authenticated User permission set.
    1. From Setup, enter Perm in the Quick Find box, then select Permission Sets.
    2. Click **New**.
    3. Enter a label such as Industries Assessment Authenticated User.
    4. From the License dropdown list, select **Industries Assessment**.
    5. Save your changes.
    6. On the Permission Set Overview page, click **System Permissions**, then click **Edit**.
    7. Enable **Discovery Framework Platform User**.
    8. Save your changes.
5. Assign the Industries Assessment Authenticated User, Omnistudio User, and Assessment Envelope for Community Users permission sets to the authenticated user record.