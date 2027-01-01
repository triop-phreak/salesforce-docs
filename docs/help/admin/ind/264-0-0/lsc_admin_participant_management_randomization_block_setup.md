---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 094fa2a9c46fcc3293baacb276b25feae33cdcb62b9e7c5d26ca1b7af6a83d71
title: Set Up Block Randomization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_randomization_block_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_randomization_block_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f71c5ec838dcaa7c5c8a2e88ea88dc910908292de6cd1539bfdf3fb315a244e
description: Help your users implement randomization by using a block algorithm type with the randomization level as central.
products:
  - Life Sciences
release: "264"
---
# Set Up Block Randomization

Help your users implement randomization by using a block algorithm type with the randomization level as central.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90455e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90455e66 ">To configure and manage randomization data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90455e66 ">Clinical Trial Manager</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Research Study Randomizations**.
2. Click **New**.
3. Enter a name for the research study randomization.
4. Select the research study that the randomization is associated with.
5. For algorithm type, select **Block**.
6. Enter a description for the research study randomization.
7. For randomization level, select **Central**.
8. Select the **Randomization Assigns Candidates to Groups** option.
    
    You can store the association between Research Study Candidate and the Assigned Research Study Comparison Group as a record in the Research Study Comparison Group Candidates.
9. Enter Minimum Block Size Multiplier.
10. Enter Maximum Block Size Multiplier.
11. If you’ve not triggered the Block Generation API, enable the **Generate Block on Demand** option.
    
    When you activate this setting, the system dynamically creates blocks when the participants are randomized by invoking the randomization API. This action ensures that randomization proceeds by generating new blocks when required.
12. Select the Status **Active**.
13. Save your changes.

#### See Also

- [Create a Research Study](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_research_study.htm&release=264.0.0&type=5 "Stores the name, title, and all the necessary essential details of the research study. You can use these details to manage and track specific details of the research studies within clinical trials.")