---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53d16b9ffb2d169dd7c19e3928685557ac8d1c66da5fd75e244028ac149964b3
title: "Workforce Scheduling Rule Type: Maximum Contracted Work"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_work_rules_max_contracted_work.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_work_rules_max_contracted_work.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d07b9676c1fc35df4a06527f18e8e0f003dbdfbfc66e5d4ec6ab71de79e5332
description: Maximum Contracted Work rule is a Workforce Scheduling work rule type that enforces contracted work limits for service resources within a defined pay period. The rule automatically tracks each resource’s total work — including service appointments, travel time, resource absences, and breaks — against their contracted maximum. This ensures compliance with labor contracts, prevents resource burnout, and eliminates the need for dispatchers to manually track each resource’s accumulated hours across the pay period. Maximum Contracted work rules are applicable to field scheduling.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Workforce Scheduling Rule Type: Maximum Contracted Work

Maximum Contracted Work rule is a Workforce Scheduling work rule type that enforces contracted work limits for service resources within a defined pay period. The rule automatically tracks each resource’s total work — including service appointments, travel time, resource absences, and breaks — against their contracted maximum. This ensures compliance with labor contracts, prevents resource burnout, and eliminates the need for dispatchers to manually track each resource’s accumulated hours across the pay period. Maximum Contracted work rules are applicable to field scheduling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Use Case

A utilities company operating under an Enterprise Bargaining Agreement (EBA) can use the Maximum Contracted Work rule to make sure mobile workers don’t exceed their 40-hour weekly limit. With the rule in place, the scheduling engine automatically enforces the limit during optimization and scheduling, freeing dispatchers from manual compliance tracking and eliminating the risk of costly contract violations.

Healthcare companies can also use this rule to protect clinicians from being overworked and to comply with regulated labor agreements. For example, a company can cap a nurse practitioner’s scheduled appointments at 25 hours per week, even if the practitioner’s operating hours availability spans the full week.

## Considerations

Pay attention to these considerations when using the Maximum Contracted Work rule.

- The work consumption calculation runs for all nonmanual scheduling operations, such as optimization and automated scheduling. It doesn’t apply to appointments that are manually dragged and dropped in the Gantt.
- Only items where the configured duration field has a non-null, non-zero value are counted toward the total.
- Resources without a pay group assigned aren’t subject to the Maximum Contracted Work rule.
- All resources assigned to the same pay group share the same scheduling constraint and contracted work limit.
- This rule applies a single definition, for example, counting by work duration or by number of appointments, to the entire workforce within a scheduling policy, even though the specific limits can vary per resource.

## Set Up Maximum Contracted Work

Setting up the Maximum Contracted Work rule requires configuring several related objects.

### Set Field-Level Permissions

Before configuring the work rule logic, ensure the admin user has the necessary field-level permissions.

1. From Setup, in the Quick Find box, enter Permission Sets and select **Workforce Scheduling Admin**.
2. Select **Object Settings** and update access for each object:
    
    - **Pay Periods**: Enable Read, Create, Edit, Delete. Ensure all fields (Start Date, End Date, etc.) have Edit Access.
    - **Pay Groups**: Enable Read, Create, Edit, Delete. Ensure all fields (Pay Frequency, etc.) have Edit Access.
    - **Scheduling Constraints**: Enable Read, Create, Edit, Delete. Ensure all fields (Max Contract Value, Calculation Mode, etc.) have Edit Access.

### Define Pay Groups and Pay Periods

Establish the frequency and specific timeframes for work limit calculations.

1. Create a pay group.
    
    The pay group defines the frequency of the payments. A resource is associated with a pay group and its contracted work limit.
    
    1. From the **App Launcher**, find and select **Pay Groups**.
    2. Click **New**.
    3. Enter a name (for example, Weekly Pay Group - Full Time Employees).
    4. Select a **Pay Frequency** for which the work is calculated (for example, Weekly). This is how often the contracted work limit resets for resources in this group.
        
        The Number of Days in Pay Period is automatically populated unless Fixed Days selected, for which you need to input a value between 1 and 3.
    5. Click **Save**.
2. Create a pay period.
    
    The pay period defines the actual boundary of the payments for a particular pay group.
    
    1. On the pay group record, select the **Related** tab.
    2. In the Pay Periods list, click **New**.
    3. Enter a name (for example, Weekly FTE).
    4. Set the **Start Date** and **End Date** (for example, a 4-year range or a specific fiscal week).
    5. Click **Save**.

### Configure Scheduling Constraints

The scheduling constraint defines the actual limit (the maximum hours of work allowed for the specified time, for example, 40 hours) and how it’s measured (what counts towards contracted hours). It calculates the total number of service appointments or the sum of numeric fields included in the pay period. A resource is associated with scheduling constraints.

1. From the **App Launcher**, find and select **Scheduling Constraints**.
2. Click **New**.
3. Enter a name (for example, Full time employees Weekly).
4. Set the **Calculation Mode**. Select **Sum** to total the duration of all counted items, or **Count** to total the number of service appointments. In Sum mode, the rule calculates the sum of numeric fields included in the pay period. It can count service appointments, travel time between appointments, resource absences (such as training and sick time), and lunch breaks toward the total work.
5. In the **Service Appointment Filter**, select which service appointments to count or include in the sum.
6. Select the **Service Appointment Field to Include in Sum** (relevant only if the Calculation Mode is Sum). This determines which numeric field on the Service Appointment to include in the sum, for example, duration. You can use the standard DurationInMinutes field or a custom field that reflects actual working time. Only items where this field has a non-null, non-zero value are counted.
7. Select the **Include Resource Absences** checkbox (relevant only if the Calculation Mode is Sum) if you want to include resource absences in the sum. Then in the Resource Absence Filter select which resource absences to include in the sum.
8. Select the **Resource Absence Field to Include in Sum** (relevant only if the Calculation Mode is Sum). This determines which field on the Resource Absence to include in the calculation of the pay period.
9. Select to include lunch breaks, all travel between appointments, or exclude the first travel from home and/or the last travel to home. These fields are relevant only if the Calculation Mode is Sum.
10. Enter the **Max Contract Value for Pay Period**. This is the maximum amount of contracted work allowed for the resource per pay period before a rule violation is triggered. Enter the value in minutes, for example, for a 40-hour weekly limit, enter 2,400.
11. Click **Save**.

### Create and Apply the Work Rule

1. From Setup, in the Quick Find box, enter Workforce Scheduling and select **Workforce Scheduling**.
2. Under **Scheduling and Optimization** select **Appointment Scheduling Logic**, and then select **Work Rules**.
3. To view or add work rule fields, open the Object Manager in Setup and select the **Work Rule** custom object.
4. To add work rules to a scheduling policy, see [Create and Manage Scheduling Policies in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_policies_manage.htm&release=264.0.0&type=5 "Scheduling policies combine work rules and service objectives to control which resources and time slots Workforce Scheduling assigns to each appointment. Work rules decide who’s eligible, and service objectives decide who’s the best fit. During scheduling and optimization, the engine applies these criteria against factors like resource skills, travel time, and urgency to make sure the right person is assigned to the right job efficiently.").

### Associate the Pay Group with the Relevant Service Resources

On each service resource record, set the **Pay Group** field to the pay group you created.

1. Navigate to the **Service Resources** tab.
2. Select the resources (or use a list view to mass-update).
3. Update the **Pay Group** field on the Resource record to match the Pay Group that you created above.
4. Click **Save**.

#### See Also

- [Create and Manage Work Rules in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_work_rules_manage.htm&release=264.0.0&type=5 "Work rules filter candidates for a service appointment by rejecting service resources that violate any rule. Every scheduling policy uses work rules to filter candidates before service objectives grade them.")