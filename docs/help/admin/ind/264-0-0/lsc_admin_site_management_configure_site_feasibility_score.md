---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c02bac3923c65b9797327f78dfbfbeb37381f2d08f5ccdf730e9726fbb2f0681
title: Configure Site Feasibility Scoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_site_management_configure_site_feasibility_score.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management_configure_site_feasibility_score.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da2513a215beda454c18e991ccb2695d44d0b84f7b80d50481be54a77fe0332b
description: Study managers can assign scores to the sites and investigators based on the assessment responses. The scoring feature uses the formula question capabilities in Discovery Framework to add a score value to each option in the questionnaire.
products:
  - Life Sciences
release: "264"
---
# Configure Site Feasibility Scoring

Study managers can assign scores to the sites and investigators based on the assessment responses. The scoring feature uses the formula question capabilities in Discovery Framework to add a score value to each option in the questionnaire.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d261727e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d261727e55 ">To configure site feasibility scoring:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d261727e55 ">
              <p>Health Cloud Starter</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Omnistudio Admin</p>
            </td>
          </tr>
        </tbody>
      </table>

1. In the Site Management guided setup, under Configure Site Feasibility Score, click **Add Picklist Values** next to Add Picklist Values to Care Program Detail Subtype.
2. In Detail Subtype Picklist Values, click **New**.
3. In the text box, enter Site Management, and save your changes.
4. In the Site Management guided setup, under Configure Site Feasibility Score, click **Update Data Mapper** next to Update SiteManagementGetOmniRecordByResearchStudyId Data Mapper.
5. Clone the SiteManagementGetOmniRecordByResearchStudyId data mapper.
6. Open the data mapper, and add a condition for the Care Program Detail subtype.
7. Activate the data mapper.

Add the SiteManagementAssessmentDataVisualization Flexcard to the Research Study page.

#### See Also

- [_Salesforce Trailhead_: Configure Unified Health Scoring](https://trailhead.salesforce.com/content/learn/modules/unified-health-scoring-with-health-cloud/configure-unified-health-scoring)