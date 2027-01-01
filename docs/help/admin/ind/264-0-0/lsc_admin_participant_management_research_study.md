---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8655d42b994e47820c9e4de1cab87996a06867218816adbee2af13851234bdcc
title: Create a Research Study
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_research_study.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_research_study.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ff3b777c21377bfa7470b3badb9681f58bafa6a300231a95654ea97f670f7dc
description: Stores the name, title, and all the necessary essential details of the research study. You can use these details to manage and track specific details of the research studies within clinical trials.
products:
  - Life Sciences
release: "264"
---
# Create a Research Study

Stores the name, title, and all the necessary essential details of the research study. You can use these details to manage and track specific details of the research studies within clinical trials.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d232976e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d232976e66 ">To add and manage data for clinical trials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232976e66 ">
              <p style="margin-bottom:0;">Clinical Trial Manager</p>
            </td>

          </tr>
        </tbody>
      </table>

Add or edit values in a custom picklist from the fields area of an object. For more information, see [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&type=5&language=en_US). To learn more about Research Study fields and values, refer [ResearchStudy](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/sforce_api_objects_researchstudy.htm).

1. From the App Launcher, find and select **Research Studies**.
2. Enter **New**, and enter the name of the research study. For example, A Study to Assess the Effect of Dexpramipexole in Adolescents and Adults With Eosinophilic Asthma (EXHALE-4).
3. If necessary, enter the title for the research study.
4. Enter the summary for the research study, and a description, if needed.
5. Select the care program that you want to add as part of this research study.
6. Select the blinding type for the research study, if any.
    
    For example, you can select Double Blinding. It’s a type of clinical trial in which participants and researchers don’t know which treatment or intervention participants receive until the trial ends.
7. Select the publication status. For example, select **Active**.
8. Select the intent type, if needed.
9. Select the phase applicable to the research study, if any.
10. Select the discontinuation reason, if any.
11. Select the start date and end date, along with time for the research study, if needed.
12. If necessary, select the uniform resource identifier, source system, and source system identifier for the research study.
13. If necessary, select the source system modified dates.
14. If necessary, select the type for the research study.
15. If necessary, select the primary contact information of the research study.
16. If necessary, enter an eligible maximum and minimum age.
17. If necessary, select an eligible gender.
18. Save your changes.