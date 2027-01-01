---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55e2fb6e0934843dbf8ca374fdf4e694b441cf6622c550349bedde833cd444fe
title: Create Predefined Tasks for Medication Therapy Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_medication_therapy_management_careplantemplate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_medication_therapy_management_careplantemplate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 511e4a954b05f1424e6c06cae249361d3c96329bdc9eeb87c971dc4277d39572
description: Help your pharmacists recommend to-do list items to their patients during medication therapy reviews. You can set up predefined, patient-specific tasks for addressing healthcare issues that pharmacists can assign to patients.
products:
  - Health
release: "264"
---
# Create Predefined Tasks for Medication Therapy Management

Help your pharmacists recommend to-do list items to their patients during medication therapy reviews. You can set up predefined, patient-specific tasks for addressing healthcare issues that pharmacists can assign to patients.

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

This preconfiguration helps to save your pharmacist’s time and enforces care standards to improve healthcare outcomes. Also, with patients being active partners in their healthcare, there’s improved patient engagement, self-care, and satisfaction.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Make sure you enable the To-do Lists settings from the Medication Management and Medication Review Settings page. This setting enables the Care Plan, Care Plan Activity, Care Plan Template, and Action Plan Template Assignment objects to help you create predefined tasks.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119138e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119138e72 ">To configure care plan templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119138e72 ">Create and Edit on Care Plan Template object</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119138e72 ">To configure action plan templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119138e72 ">Create and Edit on Action Plan Template object</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119138e72 ">To configure action plan template assignments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119138e72 ">Create and Edit on Action Plan Template Assignment object</td>

          </tr>
        </tbody>
      </table>

Patient-specific tasks can cover medical, lifestyle, behavioral, or other aspects. Just be sure they all aim to resolve the patient’s problem and help achieve health goals.

1. For each issue (health or non-health) that patients face, configure a care plan template, publish it, and save your changes. For example, create one for High Blood Pressure and one for Diabetes.
2. Create a corresponding action plan template.
    1. Set the Action Plan Type as Industries and Target Object as Care Plan. Also, select **Let users add items to action plans**.
    2. Define issue-specific tasks and add them to the action plan template.
    3. Publish the action plan template and save your changes.
3. Create an action plan template assignment to associate the care plan template and action plan template.
    
    1. Select the care plan template that you created from the Associated Object list.
    2. Select the action plan template that you created from the Action Plan Template Version list.
    3. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note If you don’t publish the care plan template and action plan template, your users can’t use any of the related predefined tasks.