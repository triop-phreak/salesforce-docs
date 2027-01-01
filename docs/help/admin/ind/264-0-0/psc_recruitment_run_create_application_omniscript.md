---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68d5b5b5f8285d582c874620bdf25f4d1ebfc3f77c92823d0fdacc4d0b0d1f9a
title: Run the Omniscript to Create Application Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_run_create_application_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_run_create_application_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5d6eecf6a665e10321825a58da5e87bc922e43d2fc82beda7f85146fc969932
description: When someone applies to a job from a posting, run the Omniscript that creates an application form and related records.
products:
  - Public Sector
release: "264"
---
# Run the Omniscript to Create Application Records

When someone applies to a job from a posting, run the Omniscript that creates an application form and related records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72030e48">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72030e48 ">To clone and customize Omnistudio Flexcards:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72030e48 ">Omnistudio Admin</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72030e48 ">To customize or publish an Experience Cloud site:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72030e48 ">
              <p dir="ltr">Be a member of the site AND have the Create and Set Up Experiences user
                permission</p>
              <p dir="ltr">OR</p>
              <p style="margin-bottom:0;" dir="ltr">Be a member of the site AND be an experience admin, publisher, or builder in
                that site</p>
            </td>
          </tr>
        </tbody>
      </table>

1. Clone the RecruitmentShowLogInAndApplyButtons Flexcard and then customize your copy.
    1. In the cloned Flexcard, select the Apply button in the LoggedIn state.
    2. In the properties panel, expand **Action**.
    3. Update the osType and osSubType input parameters with the type and subtype of the Omniscript that creates application form and other records.
    4. Activate the Flexcard.
2. Clone the ​​RecruitmentShowPosting Flexcard and then customize your copy.
    1. In the cloned Flexcard, replace RecruitmentShowLogInAndApplyButtons with the cloned Flexcard that you previously customized.
    2. Activate the Flexcard.
3. Update your career site to use your copy of the ​​RecruitmentShowPosting Flexcard.
    1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
    2. Click **Builder** for your career site.
    3. Click the ![The Pages icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/Pages_icon.png) icon, and then find and select the **Recruitment Posting Detail** page.
    4. Select the **Flexcard** component.
    5. In the properties panel, in Flexcard Name, select your copy of the ​​RecruitmentShowPosting Flexcard.
    6. Preview and publish the site.