---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a212254fd6b4c19bf7964115bf73e353f893eaf696d990ba6047f9272b815a30
title: Configure Criteria and Conditions for Child Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/stage_management_configure_child_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.stage_management_configure_child_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 887606643e033b8b8c2a3d667b5d9338b5e3af46625f0022a2c17c239b3dd64e
description: Control when parent object stage transitions occur. By evaluating the state of child records before a parent object can advance to the next stage. This evaluation makes sure that transitions align with your business process requirements.
products:
  - Manufacturing
release: "264"
---
# Configure Criteria and Conditions for Child Objects

Control when parent object stage transitions occur. By evaluating the state of child records before a parent object can advance to the next stage. This evaluation makes sure that transitions align with your business process requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Insurance Cloud, Life Sciences Cloud, and Manufacturing Cloud. <a href="https://help.salesforce.com/s/articleView?id=ind.stage_management_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1268e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1268e68 ">To configure stage management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1268e68 ">Stage Management Design User</td>

          </tr>
        </tbody>
      </table>

1. In the Stage Management builder, after you set up a stage transition for a stage, click **Add Stage Transition Rules.**
2. Click **Add Child Object Criteria and Conditions**.
3. Click **Add Child Object**, and then select the child object to add the criteria and conditions.
    
    You can add up to 5 conditions for each set of criteria. To increase this limit up to a maximum of 20, contact Salesforce Customer Support or your Account Executive.
4. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-stage_management-264-0-0-production-enus/30eec83e-5611-40a9-8b0c-95c8c4571d78/images/icon_note.png)
    
    Note For objects with a self-lookup field, set conditions to make sure that the evaluation is accurate. The self-lookup field acts as a reference to the parent object criteria. If the self-lookup field isn't set, the condition evaluates to false.
    
    In the child object criteria, the self-lookup field identifies all child objects whose IDs match the parent object IDs. For example, to close a case only if all related child cases are closed, set the lookup field for the case child object to ParentId, and set the condition to Stage=Closed.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-stage_management-264-0-0-production-enus/30eec83e-5611-40a9-8b0c-95c8c4571d78/images/icon_example.png)

Example

To manage the stage transition of the Application Form parent object, configure the transition criteria for the Applicant child object. You can set the Application Form to move from In Progress to Closed only if all Applicants are approved.