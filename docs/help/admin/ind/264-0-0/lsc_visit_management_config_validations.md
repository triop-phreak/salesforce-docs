---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e93fdcd8c5cfa96f2acf68ce1e3f3543544f53ffc5b12629b356333ea9fd0c2
title: Configure Validations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_config_validations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_config_validations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d3d89e808b2f842aae83bd9f38f90d50faeccff30b67243d0f78410c5e8a706
description: Enforce business rules and regulatory requirements for visit scheduling, business hours, and data quality during visit signing or submission.
products:
  - Life Sciences
release: "264"
---
# Configure Validations

Enforce business rules and regulatory requirements for visit scheduling, business hours, and data quality during visit signing or submission.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d136868e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136868e71 ">Define company holidays and business hours:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136868e71 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136868e71 ">Access the Admin Console to configure visit validation settings, manage planner
              settings, and activate trigger handlers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136868e71 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. To prevent users from scheduling visits too far in advance, go to **Admin Console** | **Visit Administration** | **Visit Settings**.
    
    Enter a value in **Future Visit Limit in Days** and activate the **FutureVisitLimitValidationHandler** trigger handler.
2. To prevent double-booking, configure **Visit Conflict Validation Period in Days** and **Visit Conflict Validation Mode**.
    
    Activate the **VisitConflictValidationHandler** trigger handler.
3. To require a reason for late visit reports, configure **Submission Delay Reason Fields** and **Submission Delay Reason Threshold in Days**.
    
    Activate the **VisitDelayReasonHandler** trigger handler.
4. To block scheduling on non-working days, define holidays in **Setup** | **Company Settings** | **Holidays**.
    
    In **Admin Console** | **Planner Administration**, set the **First Day of the Week** and activate the **VisitHolidayValidationHandler** trigger handler.
5. To enforce working hours, define **Business Hours** in **Setup** and assign them in **Admin Console** | **Planner Administration** | **Visit Business Hours**.
    
    Activate the **VisitHolidayValidationHandler** trigger handler.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Configure Business Hours only if you turn on the **VisitHolidayValidationHandler** trigger handler.
6. To restrict visits to preferred times, activate the **VisitMyBestTimeValidationHandler** trigger handler.
    
    This requires **Contact Point Best Contact Time** records with a type of My Best Time.
7. To prevent scheduling conflicts with time off, configure **Time Off Territory Rules** in the Admin Console.
    
    Activate the **VisitTimeOffValidationHandler** and **TUDVisitValidationHandler** trigger handlers.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note You can't add more than one healthcare organization to a single visit.

For complex or customer-specific rules, use [visit action validation scripts](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_example_visit_action_validation_script.htm&release=264.0.0&type=5 "Visit action validation scripts help make sure that users follow business rules before saving, signing, or submitting a visit. These scripts run when the user selects the Save, Sign, or Submit action.").

#### See Also

- [Trigger Handler Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&release=264.0.0&type=5 "View and activate trigger handlers in the Life Sciences Customer Engagement Admin Console.")
- [Trigger Handlers by Object](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handlers_objects.htm&release=264.0.0&type=5 "Review the names, descriptions, and trigger conditions of the trigger handlers associated with each object.")
- [Define State License Number Validations](https://help.salesforce.com/s/articleView?id=ind.lsc_license_management_define_state_license_number_validations.htm&release=264.0.0&type=5 "Check the medical license issued to an HCP to practice within a US state by configuring state license number validations (SLNs). This configuration lets sales reps check a healthcare provider's license validity before sharing product samples.")