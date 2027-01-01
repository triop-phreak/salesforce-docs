---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c040e16fe15bc74a306599ac9c4c0fd2fd001b96a04e720221d6d2cdcadc691
title: Configure Applicant Consent for Recruitment Campaigns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_recruitment_applicant_consent_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_recruitment_applicant_consent_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8b37ae0b783e0e67e09bb715170984254361ed21972cff6156e31de071a14b8
description: Enable applicants to provide consent through the career site.
products:
  - Public Sector
release: "264"
---
# Configure Applicant Consent for Recruitment Campaigns

Enable applicants to provide consent through the career site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78920e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78920e38 ">To configure Omniscripts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78920e38 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78920e38 ">To configure sharing settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78920e38 ">Manage Sharing</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78920e38 ">To assign permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78920e38 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. Build a career site, if one doesn't already exist.
    
    See [Build a Career Site for Talent Recruitment Management in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_set_up_career_site.htm&release=264.0.0&type=5 "Help job seekers learn about your organization, career opportunities, and the work environment. Enable them to search and apply for jobs that match their preferences, and track their job applications.").
2. Enable Recruitment Campaigns.
    1. From Setup, in the Quick Find box, enter Talent Recruitment Management, and then select **Talent Recruitment Management**.
    2. Turn on **Create and manage recruitment campaigns to engage candidates**.
3. Create prerequisite records.
    
    Consent collection requires communication subscription channel type records.
    
    If your org already has Talent Recruitment Management Preference enabled, toggle the preference off and on to create the required records automatically.
    
    Otherwise, create these records manually:
    
     
    | Object | Record Name |
    | --- | --- |
    | Engagement Channel Type | Recruitment Email Engagement Channel |
    | Communication Subscription | Recruitment Email Subscription |
    | Communication Subscription Channel Type | Recruitment Email Subscription Channel |
4. Customize the Consent Omniscripts.
    
    1. From the App Launcher, open **OmniStudio**.
    2. Select **OmniScripts**.
    3. Select **Applicant Communication Preferences and Data Consent**.
    4. In the Communication Preferences and Data Consent step, review the consent text.
    5. To customize the consent text to align with your organization's policies, create a new version of the Applicant Communication Preferences and Data Consent Omniscript and modify the text.
    6. Save and activate the Omniscript.
    7. Open the Applicant Profile Omniscript.
    8. Create a new version and update the Omniscript reference to the newer version of the Applicant Communication Preferences and Data Consent Omniscript.
    9. Save and activate the Omniscript.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
    
    Note If you've customized the default Omniscripts, reapply your overrides after installing the latest package. Then verify that the Applicant Profile Omniscript points to the latest version and test consent capture from the career site.
5. Synchronize the consent to Marketing Cloud Next.
    
    For instructions, see [Marketing Cloud Next Supported Consent Actions](https://help.salesforce.com/s/articleView?id=005316463&type=1&language=en_US).

#### See Also

- [Marketing Cloud Next Supported Consent Actions](https://help.salesforce.com/s/articleView?id=sf.mc_next_supported_consent_actions.htm&language=en_US)