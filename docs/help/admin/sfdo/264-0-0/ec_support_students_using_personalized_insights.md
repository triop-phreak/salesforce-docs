---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4dcfc62cc5198a4203578f2e507fc8cb8c5a8a2bcfb6928e8eb9a22dc4e92c05
title: Support Students with Personalized Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_support_students_using_personalized_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_support_students_using_personalized_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5cb52bdb68e822ffe92ab876dca9a83f510eca492a17a495259f00e6df408d6
description: To turn data into personalized support for individual students, add metrics and visualizations to a student's contact record page.
products:
  - Education
release: "264"
---
# Support Students with Personalized Insights

To turn data into personalized support for individual students, add metrics and visualizations to a student's contact record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud, Data 360, and Tableau Next</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17350e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17350e69 ">To embed Tableau Next components in a record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17350e69 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Tableau Unmetered Admin or Tableau Next Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Embed visualizations in each student's contact record page.](https://help.salesforce.com/s/articleView?id=analytics.tua_embed_viz.htm&type=5&language=en_US)
2. [Embed the metrics in each student's contact record page](https://help.salesforce.com/s/articleView?id=analytics.tua_embed_metric.htm&type=5&language=en_US).
    
    Select the semantic data model that's in use in your workspace.
3. To receive personalized insights for each student, [filter these values](https://help.salesforce.com/s/articleView?id=analytics.tua_embed_filter_values.htm&type=5&language=en_US) for embedded visualizations and metrics.
    
      
    | Visualization | Field | Record Value |
    | --- | --- | --- |
    | Academic Standing | Contact on Learner Profile | Contact Id |
    | Courses and Grades | Participant Contact on Course Offering Participant | Contact Id |
    | Credits per Term | Participant Contact on Course Offering Participant | Contact Id |
    | GPA per Term | Learner Contact on Academic Term Enrollment | Contact Id |
    
      
    | Metric | Dimension | Record Value |
    | --- | --- | --- |
    | Cumulative GPA | Contact on Learner Profile | Contact Id |