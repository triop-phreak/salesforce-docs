---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c47812e073bc950e81aac8d1d880650b1c7bcbbc694955ccbeb4a9d1956a6454
title: Complete an Assessment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_cca_assessment_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_cca_assessment_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ef2350240c69794aaa01b278c778c8a5fdb572efeec2d32b7bf385791e7278e
description: Quickly locate the correct assessment and complete it by using the Assessment component. Specific record pages show assessments related to a particular individual. The home pages of apps such as the Behavioral Health app, Integrated Care Management app, and Crisis Support Center Management app show assessments for all the accounts assigned to you. If you must pause an assessment in progress, save it as a draft. You can easily find it later and complete it at your convenience.
products:
  - Health
release: "264"
---
# Complete an Assessment

Quickly locate the correct assessment and complete it by using the Assessment component. Specific record pages show assessments related to a particular individual. The home pages of apps such as the Behavioral Health app, Integrated Care Management app, and Crisis Support Center Management app show assessments for all the accounts assigned to you. If you must pause an assessment in progress, save it as a draft. You can easily find it later and complete it at your convenience.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d131168e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131168e66 ">To complete an assessment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131168e66 ">
              <p>Read and Edit permission on Discovery Framework objects</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

The Assessment component shows selected assessments and a library of available assessments. You can filter selected assessments based on whether they're:

- Completed: Submitted by a respondent
- Not Started: Pending a response
- In Progress: Saved as a draft
- Expired: Not submitted before the expiration date

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note

People who access assessments on Experience Cloud sites don’t have the option to save an assessment as a draft. If a user on an Experience Cloud site starts an assessment but doesn’t submit it, it shows a **Not Started** status.

1. Find assessments on a record page or an app home page.
    
    The account, care plan activity, case, and clinical service request pages show assessments related to a particular individual. The home pages of apps such as the Behavioral Health app, Integrated Care Management app, and Crisis Support Center Management app show assessments for all the accounts assigned to you.
2. To see all the available assessments, click the **Assessment Finder** tab.
3. Use the filter and sort buttons to find the assessment you need.
4. Click **Start** on the assessment you want to complete.
    
    To complete an assessment that’s in progress, from the assessment’s action menu, click **Continue**.
5. Ask the questions on the assessment and record the answers. Click **Submit** when finished.
    
    If some assessment questions are prefilled with data from previously submitted responses, verify the information.
    
    If you can’t complete the assessment in one session, click **Save for later** to save your progress. The Omniscript shows a link that you can save for when you continue with the assessment later. However, it's not necessary to save this link, as the Assessment component also provides a Resume button to continue the assessment.
    
    After you submit an assessment, it appears on the **Completed** tab.
    
    Open a completed assessment in view mode by clicking the dropdown arrow, then **View**.