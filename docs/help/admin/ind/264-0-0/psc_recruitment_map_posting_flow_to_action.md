---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9603b51572ae3513fba78312d42a3275636ea200457ca4afe05d0991ad43f261
title: Map Your Omniscript to the New Posting Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_map_posting_flow_to_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_map_posting_flow_to_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24881de4e877d2e961ccbafddefb1d233327e1a53bcf9d732a31f6a4a8c6ae13
description: The New Posting quick action on the Recruitment Postings related list runs the Recruitment/CreatePosting - Create Recruitment Posting Omniscript. If you created your own Omniscript, configure the New Posting action to run your Omniscript by using the Create Recruitment Posting Flow custom setting.
products:
  - Public Sector
release: "264"
---
# Map Your Omniscript to the New Posting Action

The New Posting quick action on the Recruitment Postings related list runs the Recruitment/CreatePosting - Create Recruitment Posting Omniscript. If you created your own Omniscript, configure the New Posting action to run your Omniscript by using the Create Recruitment Posting Flow custom setting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d116421e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116421e38 ">To edit custom settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116421e38 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116421e38 ">To edit profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116421e38 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. For Create Recruitment Posting Flow, click **Manage**.
3. To specify the custom setting data for the first time, click **New**. To edit existing data, click **Edit**.
4. Specify the language, type, and subtype of your Omniscript.
5. Save your changes.
6. Give recruiters access to the custom setting through their user profile.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Click the name of the profile that you want to edit.
    3. Select Custom Setting Definitions, and then click **Edit**.
    4. Select Create Recruitment Posting Flow, and click **Add**.
    5. Save your changes.