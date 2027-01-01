---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d9155b839e41e8e001719e448c85232dfe5c3ac4ec6fff9bf047e3f117325d1
title: Create Authenticated Users Sharing Rules in Participant Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_sharing_rules_authenticated_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_sharing_rules_authenticated_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec63c22f9bca25874e4911c9ff013366041f6d2fac728e838323e3a33b58a2ec
description: Experience Cloud site sharing rules are a special type of criteria-based sharing rules that you use to grant record access to authenticated portal users.
products:
  - Life Sciences
release: "264"
---
# Create Authenticated Users Sharing Rules in Participant Management

Experience Cloud site sharing rules are a special type of criteria-based sharing rules that you use to grant record access to authenticated portal users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d260388e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d260388e66 ">To create sharing rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d260388e66 ">Manage Sharing</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, find Sharing Settings, and select it.
2. Click **Edit**.
3. For the Experience Cloud user who is already registered on the portal, select Default Internal Access as **Public Read Only**.
4. Select Default External Access as **Public Read Only** for these objects: Authorization Form, Authorization Form Text, Data Use Purpose, Research Study Candidate, and Care Program.
5. Save your changes.