---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d29227537e8d4af8ce821650130e99dbf31edc8cfee2889ea5f2cf42ac0eaa9
title: Complete an Assessment for Integrated Care Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_integrated_care_management_complete_assessment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_complete_assessment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76c5a57a757084a62e351d04ca66c094375ae70e1085e9243aaecee785627ac9
description: Use Discovery Framework-based internal assessments configured in Salesforce, MCG assessments, and suggested assessments to gather health-related information from your patients or members. After you’ve collected that information, you can use it to create care plans.
products:
  - Health
release: "264"
---
# Complete an Assessment for Integrated Care Management

Use Discovery Framework-based internal assessments configured in Salesforce, MCG assessments, and suggested assessments to gather health-related information from your patients or members. After you’ve collected that information, you can use it to create care plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68461e71">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68461e71 ">To complete an assessment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68461e71 ">
              <p>Read and Edit permission on Discovery Framework objects</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Only assessments with single-select or multi-select questions are compatible with Integrated Care Management. If you don’t have any assessments of this type, talk to your Salesforce admin.

Assessments you complete from a Care Plan Activity page appear only on that page, not on the related Account or Contact page.

1. Find assessments on a record page or an app home page.
    
    The account, care plan activity, case, and clinical service request pages show assessments related to a particular individual. The home pages of apps such as the Behavioral Health app, Integrated Care Management app, and Crisis Support Center Management app show assessments for all the accounts assigned to you.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note MCG assessments don’t appear on the care plan activity and home pages.
2. To see all the available assessments, click the **Assessment Finder** tab.
3. Use the filter and sort buttons to find the assessment you need.
    
    If your admin has enabled MCG Care Guidelines, use these filters to find the assessment you’re looking for:
    
    **Search Assessments In**: Select Internal Assessments to search Discovery Framework assessments configured in Salesforce, MCG Assessments for external assessments that are based on MCG guidelines, or Suggested Assessments for secondary assessments suggested from MCG and internal assessments.
    
    **Search Type**: Specify the criteria for your search.
    
    **Product**: Select TC if the assessment is based on Transition of Care guidelines. Select CCG for Chronic Care Guidelines.
4. Click **Start** for the assessment you want to complete. For LIDM type MCG assessments, click **New Care Plan** to launch the care plan creation workflow.
    
    To complete an assessment that’s in progress, from the assessment’s action menu, click **Continue**.
    
    If a newer edition of an MCG assessment is available at the time of resumption, you can choose to start the new edition or resume the older edition.
5. Ask the questions on the assessment and record the answers. If you’re administering MCG assessments, don't skip the questions tagged with **QM** as these are important for quality metrics reporting.
    
    If some assessment questions are prefilled with data from previously submitted responses, verify the information.
6. Click **Submit** when finished.
    
    If you can’t complete the assessment in one session, click **Save for later** to save your progress.
    
    To save your progress and continue with the assessment without interruption, click **Save Changes**.
    
    If autosave is enabled, the assessment is automatically saved every few seconds to make sure that you don't lose your progress.
    
    After you submit an assessment, it appears on the **Completed** tab.
    
    Open a completed assessment in view mode by clicking the Actions button, then **View**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note You can only see the questions with recorded responses in the view mode for Discovery Framework-based internal assessments.

After submitting MCG and internal, Discovery Framework assessments, patients may be suggested optional, secondary assessments based on their responses to the primary assessment. Administer suggested assessments to patients to thoroughly examine any potential risks or comorbidities in a timely manner.