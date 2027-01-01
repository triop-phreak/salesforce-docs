---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eee5921ee7241df2a8827c22c2f127bd0e79a73a88cb19f5d4e25a803b73885c
title: Enroll Case Participants in Programs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_care_plans_enroll_case_participants.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_enroll_case_participants.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf016ea813c7a00f273803866cff50f717152fb0fc875a67edab4f69f31c35fe
description: From a case record, identify the programs that meet the needs of case participants, and enroll the participants in the programs.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Enroll Case Participants in Programs

From a case record, identify the programs that meet the needs of case participants, and enroll the participants in the programs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Care Plans. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8265e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e61 ">To access cases and case programs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8265e61 ">
              <p>Care Plans Access permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that you have case records for the participants and the required program records.

1. From the App Launcher, find and select **Cases**.
2. Select a case.
3. On the Case Programs related list, click **Enroll Participants**.
4. Search for and select one or more programs, and then click **Next**.
5. Select the participants, and then click **Next**.
6. For each participant, review and confirm the enrollment details.
7. Save your changes.

Salesforce creates case program and program enrollment records for the enrolled individuals. If an active program enrollment record exists for a participant, then a duplicate record isn’t created.