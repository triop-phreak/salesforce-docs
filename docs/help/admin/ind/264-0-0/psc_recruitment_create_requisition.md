---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 907554a1fbb75f28c34ac0673c096842de2491417019fcee9702f079d6381fa4
title: Create a Recruitment Requisition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_create_requisition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_create_requisition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b955c4579d8d711da52ecb1b867c20c4944a77d88459ad67f767ce54d7aa83f6
description: Work with the hiring manager to create a recruitment requisition for a vacant job position and submit it for the hiring manager’s approval.
products:
  - Public Sector
release: "264"
---
# Create a Recruitment Requisition

Work with the hiring manager to create a recruitment requisition for a vacant job position and submit it for the hiring manager’s approval.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56436e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56436e60 ">To create a recruitment requisition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56436e60 ">Talent Recruitment Management Specialist Access</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Talent Recruitment Management**.
2. From the app’s navigation menu, select **Recruitment Requisitions**, and then click **New**.
3. Enter a title for the vacancy that the recruitment requisition is for. Also, enter the title for the vacancy that you want to show externally in job postings.
4. Select **Draft** as the state.
5. Enter a description for the vacancy.
6. Select the date by which you expect to hire someone.
7. Save your changes.
8. Relate the recruitment requisition to the vacant job position.
    1. On the Job Position Recruitment Requisitions related list, click **New**.
    2. Enter a name for the record.
    3. Search for and select the job position.
    4. Select the effective start and end dates for the job position’s association with the recruitment requisition.
    5. Save your changes.
9. When you’re ready to share the recruitment requisition with the hiring manager, add the hiring manager as a participant.
    1. On the Recruitment Requisition Participants related list, click **New**.
    2. In Participant, select **User**, and then search for and select the hiring manager.
    3. In Participant Role, select the compliant data sharing role for the hiring manager.
    4. To add context about the participant, enter your comments.
    5. Select **Active**.
    6. Save your changes.
10. To request the hiring manager’s approval, click ![The Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/click_down_icon.png), and then select **Submit for Approval**.