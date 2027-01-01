---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ebe4bd53a934e741480493e64b8c99e58d8c951e8614f7f405a5c03152721c5
title: Add Questions to a Rubric
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_add_questions_to_a_rubric.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_add_questions_to_a_rubric.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30a8deca803cb19aa1dc753f2c495d4b9700575b1941362d16465935585e592a
description: Create an Omniscript that includes assessment questions to use as a rubric to score applications.
products:
  - Education
release: "264"
---
# Add Questions to a Rubric

Create an Omniscript that includes assessment questions to use as a rubric to score applications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88345e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88345e74 ">To add questions to a rubric:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88345e74 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Assessment Questions**.
2. Click **Select Questions**.
3. Select **Base Discovery Framework** as the usage type.
    
    If you don’t have Pulse Checks enabled, you don’t need to select a usage type.
4. In Omniscript Details, enter a name for the Omniscript that describes the rubric’s purpose.
    
    For example, enter Undergraduate Application Review Rubric.
5. Select a language.
6. Enter a type for the Omniscript.
    
    For example, enter Admissions.
7. Enter a subtype for the Omniscript.
    
    For example, enter Rubric.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note The type and subtype fields help organize the list of Omniscripts.
8. Next to Untitled Step, click **Edit step: Untitled Step**.
9. Enter a label that describes the set of questions.
    
    For example, Criteria.
10. From Category, select **Admissions**, and then click **Select All**.
11. Click **Add Questions to Step**, and then select the value that you entered for Untitled Step.
    
    For example, select **Criteria**.
12. Click **Build Omniscript**.
13. From the App Launcher, find and select **Omniscripts**, and open the Omniscript that you previously created.
    
    For example, click **Undergraduate Application Review Rubric**.
14. Click the **Step 1** section, click **Build**, and then expand **Actions**.
15. Drag **Integration Procedure Action** below the Save-Responses step to make it the final step in the Omniscript.
16. Select **EDUAdmissions\_CalculateAndSaveAssessmentScore** as the Integration Procedure.
    
    If you previously cloned or modified the EDUAdmissions\_CalculateAndSaveAssessmentScore Integration Procedure, select that version.
17. Click the **Setup** tab.
18. Click **Step Chart Options**, and then select **Hide Step Chart**.
19. Click **Messaging Framework**, and then select **Pub/Sub**.
20. In Key, enter status.
21. In Value, enter completed.
22. Activate your Omniscript.