---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8dd10fc0691430d6fdf101ae91bdb997e73e06a7b79bb08fff19f0956e7ebc73
title: Set Up Service Territory Prioritization Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_advanced_therapy_management_service_territory_prioritization_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_service_territory_prioritization_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f35571a31a158ef9facb3c59f16d9a0cb11cff470491b726889c00138c0cdbb
description: Help users search for available slots in their preferred work procedure step locations with service territory prioritization rules. For every parent service territory where a therapy is held, configure a set of child service territories where work procedure steps are held, with a priority number assigned to each set.
products:
  - Life Sciences
release: "264"
---
# Set Up Service Territory Prioritization Rules

Help users search for available slots in their preferred work procedure step locations with service territory prioritization rules. For every parent service territory where a therapy is held, configure a set of child service territories where work procedure steps are held, with a priority number assigned to each set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d199357e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199357e66 ">To access the Advanced Therapy Management app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199357e66 ">Health Cloud Advanced Therapy Orchestration permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199357e66 ">To set up service territory prioritization rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199357e66 "> Multi-Step Scheduling permission set</td>

          </tr>
        </tbody>
      </table>

Service territory prioritization rules use ascending order of priority, that is, the combination of conditions with priority number 1 is picked first.

For example, Cell and Gene Therapy is a work procedure held at Goodly Healthification Cell and Gene Therapy Center (parent service territory). There are two sets of preferred locations for work procedure steps.

- Set A: Apheresis, manufacturing, and infusion are all performed in New York (Priority 1)
- Set B: Apheresis, manufacturing, and infusion are all performed in Chicago (Priority 2)

When the treatment center coordinator searches for slots, the slot formation logic first checks for available slots in Set A (Priority 1). If no slots are found, the slot formation logic checks for the next preference (Set B, Priority 2).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Make sure that you enable Advanced Scheduling in your org. When Advanced Scheduling is enabled, Advanced Therapy Management ignores service territory relationships while building slot chains.

1. From App Launcher, find and select **Work Type Service Territory Scheduling Priorities**, and click **New**.
2. Select the parent service territory.
3. Select the work procedure.
4. Select a work type that’s part of the selected work procedure.
5. Select the service territory where the selected work type is performed.
    
    The service territory where the related work type is performed must be associated with a parent service territory record, such as a treatment center.
6. The Usage Type field is autopopulated. Keep it as is.
7. Assign a priority number to the combination of conditions.
    
    - Set a priority number for all steps in a work procedure for the prioritization rule to be valid.
    - Priorities are configured per work procedure. Different work procedures in the same location can have different priorities.
    - The priority number must be unique for each combination of work procedure, work type, parent service territory, and child service territory where the work type is performed.
    - If the same work procedure exists in multiple locations, adjust the priority numbers to reflect the preferred location order.
    - Enable Advanced Scheduling for these rules to take effect.
    
    ![Work type service territory scheduling priorities page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_atm_work_type_service_territory_scheduling_priorities.png)
8. Save your changes.