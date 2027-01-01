---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d00596eeed52928f07b1117ab06deb4a4543bd39b70caffbc76eae576325c22
title: Customize Picklist Values for Outcome and Indicator Entities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_patient_program_outcome_management_configure_picklist_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_patient_program_outcome_management_configure_picklist_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07cb4495537108b4dd71a116d84191a236c3307303a5fdb69444ad81daf82de5
description: Customize the picklist values, making it easier for case managers to choose the appropriate options.
products:
  - Life Sciences
release: "264"
---
# Customize Picklist Values for Outcome and Indicator Entities

Customize the picklist values, making it easier for case managers to choose the appropriate options.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d97727e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97727e66 ">To edit indicator assignments, indicator definitions, outcomes, and outcome
              activities:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97727e66 ">Patient Program Outcome Management permission set</td>

          </tr>
        </tbody>
      </table>

You must include picklist values for these Salesforce objects and their fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97727e103">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97727e106">Field</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d97727e103 ">Indicator Assignment</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97727e106 ">Indicator Assignment Type</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97727e106 ">Status</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d97727e103 ">Indicator Definition</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97727e106 ">Status</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d97727e103 ">Outcome</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97727e106 ">Status</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97727e106 ">Term</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d97727e103 ">Outcome Activity</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97727e106 ">Type</td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for indicator assignment object, go to Fields and Relationships.
2. Select **Indicator Assignment Type**.
3. In the Indicator Assignment Type Picklist Values section, click **New**.
4. Enter Outcome and Care Program. Enter each value on its own line.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note You can configure any value based on your business needs, but the Patient Program Outcome Management data model supports the calculation of indicator results at the care program and outcome levels.
5. Save your changes.
    
    You’ve configured the picklist values for the Indicator Assignment Type field for the Indicator Assignment object.
6. Similarly, add the Outcome and Care Program values for the Type field for the Outcome Activity object.
7. Similarly, configure the picklist values for all fields mentioned in the table.