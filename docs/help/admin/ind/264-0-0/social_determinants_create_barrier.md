---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 860baa9d519f252bed74c0ec860304e7aada3a0400491d1e6e7a49e4a73a4bc0
title: Create a Barrier
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/social_determinants_create_barrier.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.social_determinants_create_barrier.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a36e99fa8c0cd47886e0af0f985a931d2aaa258b525d29b1a181489bb370df5
description: When you receive new information about a challenge that a patient or member faces, you capture the information in a barrier card. Within the barrier record, you can select the type of barrier you’re entering. Then, add important information such as the person’s name, the status and priority of the barrier, the related case, and the effective dates. Barriers appear in the component in the order you create them. So the newest barrier appears first.
products:
  - Health
release: "264"
---
# Create a Barrier

When you receive new information about a challenge that a patient or member faces, you capture the information in a barrier card. Within the barrier record, you can select the type of barrier you’re entering. Then, add important information such as the person’s name, the status and priority of the barrier, the related case, and the effective dates. Barriers appear in the component in the order you create them. So the newest barrier appears first.

### Required Editions

Add the Care Determinants Component on the account’s record page using Lightning App Builder.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25361e32">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d25361e32 ">To create a care barrier</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25361e32 ">Read, Create, and Edit on Care Barrier</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25361e32 ">Read, Create, and Edit on Care Barrier Type</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25361e32 ">Read and Edit on Account</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d25361e32 ">To relate a social determinant to a barrier</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25361e32 ">Read, Create, and Edit on Care Barrier Determinant </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25361e32 ">Read, Create, and Edit on Care Determinant </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25361e32 ">Read, Create, and Edit on Care Determinant Type</td>
          </tr>
        </tbody>
      </table>

1. From the account’s record page, scroll down to Barriers. In the search box, enter the name of the barrier you want to find. If you can’t find it, you can add a barrier by clicking **New Barrier**.
2. In Care Barrier Type, select an existing care barrier type. To create a care barrier type, click **New Care Barrier Type**.
3. Enter a name for the barrier. This text appears as the heading of the barrier card or the title of the barrier if your organization shows in a list.
4. Make sure the patient or member associated with the barrier is selected.
5. Select a status for the barrier. Your Salesforce admin can configure the app so that only open barriers appear in the record.
6. Select a priority for the barrier.
7. To make the barrier type available to use, select **Active**.
8. Search for the case or the account that this barrier is associated with.
9. Optionally, select the date from when the barrier is no longer in effect.
10. Optionally, select the date from when the barrier goes into effect.
11. In Related Social Determinants, select at least one social determinant that is related to the barrier.
12. To save the barrier and create related intervention tasks, click **Save Barrier and Add Interventions**. To save only the barrier, click **Save Barrier**.