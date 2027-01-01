---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 339680e013ba6842707fdeee9d437af83bb9317fe7f793a1799fd50f5e5618bd
title: Set Up Site and Site Investigator Scoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_site_management_setup_site_investigator_scoring.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management_setup_site_investigator_scoring.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9a7a0b89baeb5d71c33e3162305b21fafcf6a9713f465b6d4f24295e6b633d4
description: Your users can classify site investigators by assigning scores to the investigators. Users can generate weighted scores for site investigators based on attributes such as clinical trial experience, trial performance-cycle times, and legal compliance. To generate scores, users can also use the existing Salesforce platform capabilities, such as the Business Rule Engine (BRE) or Data 360 features like Calculated Insights or Einstein Studio. Alternatively, users can bring in the proprietary scores that they’ve generated with their own tools.
products:
  - Life Sciences
release: "264"
---
# Set Up Site and Site Investigator Scoring

Your users can classify site investigators by assigning scores to the investigators. Users can generate weighted scores for site investigators based on attributes such as clinical trial experience, trial performance-cycle times, and legal compliance. To generate scores, users can also use the existing Salesforce platform capabilities, such as the Business Rule Engine (BRE) or Data 360 features like Calculated Insights or Einstein Studio. Alternatively, users can bring in the proprietary scores that they’ve generated with their own tools.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107947e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107947e55 ">To set up site investigator scoring:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107947e55 ">
              <p>Health Cloud Starter </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Study Manager for Site Management</p>
            </td>
          </tr>
        </tbody>
      </table>

1. In the Site Management guided setup, under Set Up Site Investigator Search, click **Go to Setup** next to Set Up Site Investigator Scoring.
    
    If the Site Management preference is enabled in the org, the OverallInvestigatorScore and the OverallFacilityScore categories are created by default.
2. To add classification to the score, click the score category, and then click **Add Classification**.
3. To edit a default score category, click the category, and then click **Edit Category**.
    
    If you update the name of a default score category, make sure that you update the value field on the Investigator Score Category configuration page in the Data Processing Engine definition.
4. To add a score category to the score, click the score category, and then click **Add Classification**.