---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99aac1c0a89ee0d250cdb418af1d6eb2a0d580169323e40d6a19f29556e0053e
title: Use Your Own Flexcard to Preview Recruitment Postings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_use_custom_posting_preview_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_use_custom_posting_preview_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 662fe35a16a6315c95e364f91cddd857bfeae7cb5357c3c64572be045ca98dca
description: The Create Recruitment Posting guided flow uses the RecruitmentShowPostingPreview Flexcard to show recruiters how a recruitment posting appears on your Experience Cloud site for job seekers. To use a customized Flexcard for the preview, update the Recruitment Posting Preview custom setting.
products:
  - Public Sector
release: "264"
---
# Use Your Own Flexcard to Preview Recruitment Postings

The Create Recruitment Posting guided flow uses the RecruitmentShowPostingPreview Flexcard to show recruiters how a recruitment posting appears on your Experience Cloud site for job seekers. To use a customized Flexcard for the preview, update the Recruitment Posting Preview custom setting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22040e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22040e38 ">To edit custom settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22040e38 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22040e38 ">To edit profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22040e38 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. For Recruitment Posting Preview, click **Manage**.
3. To specify the custom setting data for the first time, click **New**. To edit existing data, click **Edit**.
4. Specify the language, type, and subtype of your Omniscript.
5. Save your changes.
    
    Next, give recruiters access to the custom setting through their user profile.
6. Give recruiters access to the custom setting through their user profile.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Click the name of the profile that you want to edit.
    3. Select **Custom Setting Definitions**, and then click **Edit**.
    4. Select **Recruitment Posting Preview**, and click **Add**.
    5. Save your changes.