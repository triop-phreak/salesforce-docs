---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 349c871932e2a23a133341063c97be97548cb187a2a6b40bd16297229bf3faad
title: Create a Research Study Comparison Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_research_comparison_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_research_comparison_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cda7d809890a341d382d7962225392f2e96ea0cb4b3a228b70fcc6b84f3c790c
description: Capture and organize essential details about the participants allocated to the comparison groups by creating a research study comparison group record.
products:
  - Life Sciences
release: "264"
---
# Create a Research Study Comparison Group

Capture and organize essential details about the participants allocated to the comparison groups by creating a research study comparison group record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d215759e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d215759e66 ">To add and manage data for clinical trials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d215759e66 ">
              <p style="margin-bottom:0;">Clinical Trial Manager</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Research Study Comparison Groups**, and then click **New**.
2. Enter a name for the research study comparison group.
3. Select the research study that you want to add to the comparison group.
4. Enter the allocation ratio.
    
    The distribution of participants across groups can be controlled using the allocation ratio field. If you leave this field blank, it defaults to 1. For example, consider a study with three comparison groups and allocation ratio values of 1:1:2. If the study has 100 participants, the distribution will be as: 25 participants in the first group, 25 participants in the second group, and 50 participants in the third group.
5. If necessary, enter a description for the research study comparison group.
6. Select the type code that represents the main intent of the research study for the comparison group.
7. Save your changes.