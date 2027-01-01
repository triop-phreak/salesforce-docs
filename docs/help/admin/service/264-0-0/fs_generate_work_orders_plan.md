---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63feb1386eaf36bfbc1206910cc89d953121d2c430735b7a057fa65df66e5c49
title: Guidelines for Generating Work Orders from a Maintenance Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_generate_work_orders_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_generate_work_orders_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79bb1add4b139f45fd590484b3263fc4c44dca1a69e2fe35bf0ba7c69e8066a0
description: Field Service maintenance plans offer a quick way to automate the creation of work orders for periodic maintenance visits. Learn how to generate work orders from a maintenance plan.
products:
  - Field Service
release: "264"
---
# Guidelines for Generating Work Orders from a Maintenance Plan

Field Service maintenance plans offer a quick way to automate the creation of work orders for periodic maintenance visits. Learn how to generate work orders from a maintenance plan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d130765e70">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d130765e70 ">To create work orders from maintenance plans</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d130765e70 ">
            <p>Create, view, and edit on Service Appointments, Work Orders, and Work Order Line
              Items</p>
            <p>View and edit on Maintenance Plan, Maintenance Work Rules, and Maintenance
              Assets</p>
            <p>AND</p>
            <p style="margin-bottom:0;">View on Assets</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d130765e70 ">To view, create, and update recordset filter criteria</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d130765e70 ">
            <p>View, create, and edit on Service Appointments, Shifts, Recordset Filter
              Criteria, and Recordset Filter Criteria Rules</p>
            <p>AND</p>
            <p>Delete on Recordset Filter
              Criteria and Recordset Filter Criteria Rules</p>
            <p style="margin-bottom:0;">View access on the Source Object,
              Filtered Object, and Filtered Object fields</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Refer to [Guidelines for Working with Maintenance Work Rules](https://help.salesforce.com/s/articleView?id=service.fs_multiple_maintenance_schedule_guidelines.htm&release=264.0.0&type=5 "With maintenance work rules you set up multiple recurring maintenance schedules for maintenance assets. Learn how maintenance work rule settings affect work order generation.") for details on how work orders are generated from maintenance work rules.

## How Many Work Orders Are Generated at a Time?

Maintenance plan work orders are generated in batches. The number of work orders in a batch is based on several maintenance plan settings:

- Generation timeframe: determines how far into the future work orders are generated
- Frequency: determines the amount of time between work order dates
- Number of maintenance assets: work order is created per asset, per suggested maintenance date

For example, with a generation timeframe of 1 year, a frequency of 2 months, and two maintenance assets, one batch contains 14 work orders that cover 1 year’s worth of maintenance visits. Work orders are also generated for the final day of the timeframe. If the generation timeframe is 1 year and the Date of the first work order in the next batch is January 1, 2020, work orders are also generated for January 1, 2021.

Note that the **Work Order Number** field might not correspond sequentially with the **Suggested Maintenance Date** field. For more information, refer to the [Work Order](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_workorder.htm) developer documentation.

## How Do I Generate Work Orders?

You can manually generate each batch of work orders or choose to have a new batch generated automatically. If frequent changes are needed after each visit, manual generation gives you more control. Automatic generation provides the assurance that you’re delivering the maintenance you promised to your customer.

Both methods allow you to customize batch generation timing using Generation Horizon (Days) or select **Generate new batch upon completion**. For details, see [Maintenance Plan Fields](https://help.salesforce.com/s/articleView?id=service.fs_maintenance_fields.htm&release=264.0.0&type=5 "Maintenance plans, maintenance assets, and maintenance work rules have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note If **Generate new batch upon completion** is selected, a new batch of work orders isn’t generated for a maintenance asset until the final work order for that asset in the current batch is completed. If one maintenance asset’s final work order is completed but another’s is stalled, work orders are generated only for the first maintenance asset. This behavior results in a staggered batch generation schedule for the maintenance plan.

To manually generate work orders from a maintenance plan:

- Confirm that **Auto-generate work orders** isn’t selected.
- Click **Generate work orders**. When the Work order generation status on the maintenance plan changes to Complete, the generated work orders appear in the Work Orders related list.
- When creating a maintenance plan, maintenance asset, or maintenance work rule, enter a **Next Suggested Maintenance Date** that starts in the future (starting tomorrow).
- If the maintenance work rules date of the first work order in the next batch is earlier than the current date minus the generation time frame, the update **Next Suggested Maintenance Date** to fall into the eligible date range.
- If the **Next Suggested Maintenance Date** is outside the eligible generation window, adjust that date to align with the date of generation to yield expected results. For example, if you expect work orders to be created on a specific date of the month, ensure that the **Next Suggested Maintenance Date** is within the eligible generation window.

To turn on automatic generation, select **Auto-generate work orders**.

## If Auto-Generation Is Turned On, When Is a New Batch Generated?

When you’re using maintenance plans without maintenance work rules:

- If the maintenance plan includes assets, a new batch is generated for each maintenance asset on the maintenance asset’s Date of the first work order in the next batch.
- If the maintenance plan doesn’t include any assets, a new batch is generated on the maintenance plan’s Date of the first work order in the next batch.

When you’re using maintenance plans with maintenance work rules, automatic generation picks up the maintenance plan when a maintenance work rule’s Date of the first work order in the next batch is on or before today plus the generation horizon. See [How Does Generation Horizon Affect Automatic Generation with Maintenance Work Rules?](https://help.salesforce.com/s/articleView?id=service.fs_generate_work_orders_plan.htm&release=264.0.0&type=5)

To further customize batch generation timing, specify a Generation Horizon (Days) or select **Generate new batch upon completion**. For details, see [Maintenance Plan Fields](https://help.salesforce.com/s/articleView?id=service.fs_maintenance_fields.htm&release=264.0.0&type=5 "Maintenance plans, maintenance assets, and maintenance work rules have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.").

## How Does Generation Horizon Affect Automatic Generation with Maintenance Work Rules?

Starting Winter ’27, automatic generation uses the maintenance plan’s Generation Horizon (Days) to determine when to pick up a maintenance plan that uses maintenance work rules. This behavior applies to maintenance work rules on the maintenance plan and on its maintenance assets. Before Winter ’27, automatic generation picked up every maintenance plan that uses maintenance work rules and has **Auto-generate work orders** selected on every run, regardless of the maintenance work rules’ Date of the first work order in the next batch.

Automatic generation picks up the maintenance plan when at least one of its maintenance work rules has a Date of the first work order in the next batch on or before today plus the generation horizon. When the plan is picked up, work orders are generated for each rule whose Date of the first work order in the next batch is on or after today minus the generation timeframe.

Work orders are generated according to the recurrence pattern up to, but not including, today plus the generation horizon plus the generation timeframe, and not past the maintenance plan’s End Date. Work orders aren’t generated for dates before today.

If Generation Horizon (Days) is blank or 0, automatic generation doesn’t pick up the maintenance plan until the maintenance work rule’s Date of the first work order in the next batch is reached, even if the generation timeframe is longer.

For example, a maintenance work rule’s Date of the first work order in the next batch is November 1. With a generation horizon of 0, automatic generation picks up the maintenance plan on November 1. With a generation horizon of 5, automatic generation picks up the maintenance plan on October 27.

To generate work orders before their suggested maintenance date, use one of these options.

- **Set the generation horizon (recommended).** On the maintenance plan, set Generation Horizon (Days) to the number of days of lead time that you need. For example, to generate work orders 6 days before their suggested maintenance date, enter 6. The next run picks up the maintenance plan when the rule’s date of the first work order in the next batch is on or before today plus the generation horizon. A large generation horizon combined with a long generation timeframe can generate more work orders in one batch.
- **Change the date of the first work order in the next batch (one-time fix).** To process a maintenance plan immediately without changing its generation horizon, set the maintenance work rule’s Date of the first work order in the next batch to today, or to a date no earlier than today minus the generation timeframe. This option shifts the schedule’s starting point, so work orders are generated from the new date instead of the original suggested maintenance date. It addresses individual cases only. For a permanent fix, set the generation horizon.

## Can I Get a Report of the Work Orders Generated?

To receive a Chatter post detailing the work orders, work order items, and service appointments generated for each maintenance plan, see the following topics:

- [Customize chatter feed tracking](https://help.salesforce.com/s/articleView?id=experience.collab_feed_tracking.htm&type=5&language=en_US)
- Turn on [field history tracking](https://help.salesforce.com/s/articleView?id=xcloud.tracking_field_history_for_standard_objects.htm&type=5&language=en_US) on work order generation status
- [Create a report type on the feed to see all the feeds in one report](https://help.salesforce.com/s/articleView?id=xcloud.reports_defining_report_types.htm&type=5&language=en_US)

## How Do Generation Methods Work?

Generation methods can help simplify dispatch by combining work for the same day into a parent work order with a work order line item for the relevant asset covered by the maintenance plan. Also, you can choose to create a service appointment for the work order or suite work order line item.

On a maintenance plan, select your generation method preferences.

- Choose whether to create one work order or one work order line item for each maintenance asset. Where you have maintenance work rules on a maintenance asset, it means one work order or one work order line item for each maintenance work rule.
- If you select **One work order line item per asset**, choose whether to create a service appointment for each work order or each work order line item.

To ensure that all assets with the same suggested maintenance date are maintained under one work order, select **One work order line item per asset**. If each asset needs a separate service appointment, select **One service appointment per work order line item**.

When **One work order line item per asset** is set, a work order line item is generated for each relevant asset and maintenance work rule. All work order line items sharing Next Suggested Maintenance Date are grouped under a work order.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note To provide guidance on which asset to service first, second, and so on, create guided actions, or flows, in the parent work order.

If **Work Order Generation Method** is left as **None**, the generation is defaulted to one work order per asset.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:10%">
          <col style="width:10%">
          <col style="width:10%">
          <col style="width:10%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d130765e412">Work Order Generation Method</th>
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d130765e415">Service Appointment Generation
              Method</th>
            <th scope="col" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" id="d130765e418">Result</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d130765e424">One work order per asset</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d130765e427">One work order line item per asset</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d130765e430">One service appointment per work order</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d130765e433">One service appointment per work order line item</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="One work order per asset" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d130765e412 d130765e424 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/resources-global/_corporate/images/checkmark.png" alt="selected"></span></td>

            <td data-label="One work order line item per asset" class="slds-cell-wrap" style="vertical-align:top;" headers="d130765e412 d130765e427 ">&nbsp;</td>

            <td data-label="One service appointment per work order" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d130765e415 d130765e430 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/resources-global/_corporate/images/crossmark.png" alt="invalid"></span></td>

            <td data-label="One service appointment per work order line item" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d130765e415 d130765e433 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/resources-global/_corporate/images/crossmark.png" alt="invalid"></span></td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d130765e418 ">
              <p>If <strong class="uicontrol">Work Order Generation Method</strong> is set to <strong class="uicontrol">One
                  work order per asset</strong>, you can’t set a <strong>Service Appointment
                  Generation Method</strong>.</p>
              <p>Each asset and relevant maintenance work rule creates a work order. If a work
                type is associated with auto-create service appointment enabled, a service
                appointment is created for each work order.</p>
              <p><strong>Example:</strong> A maintenance plan with four assets, a generation time frame of 6
                months, and a frequency of 1 month produces: </p>
              <ul>
                <li>Four work orders a month, 24 work orders for 6 months.</li>

                <li>A service appointment for each work order, if the auto-create service
                  appointment is enabled on an associated work type.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="One work order per asset" class="slds-cell-wrap" style="vertical-align:top;" headers="d130765e412 d130765e424 ">&nbsp;</td>

            <td data-label="One work order line item per asset" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d130765e412 d130765e427 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/resources-global/_corporate/images/checkmark.png" alt="selected"></span></td>

            <td data-label="One service appointment per work order" class="slds-cell-wrap" style="vertical-align:top;" headers="d130765e415 d130765e430 ">&nbsp;</td>

            <td data-label="One service appointment per work order line item" class="slds-cell-wrap" style="vertical-align:top;" headers="d130765e415 d130765e433 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d130765e418 ">
              <p style="margin-bottom:0;"><strong>Invalid:</strong> If <strong class="uicontrol">Work Order Generation Method</strong> is set to
                <strong class="uicontrol">One work order line item per asset</strong>, you must select a
                <strong class="uicontrol">Service Appointment Generation Method</strong>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="One work order per asset" class="slds-cell-wrap" style="vertical-align:top;" headers="d130765e412 d130765e424 ">&nbsp;</td>

            <td data-label="One work order line item per asset" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d130765e412 d130765e427 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/resources-global/_corporate/images/checkmark.png" alt="selected"></span></td>

            <td data-label="One service appointment per work order" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d130765e415 d130765e430 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/resources-global/_corporate/images/checkmark.png" alt="selected"></span></td>

            <td data-label="One service appointment per work order line item" class="slds-cell-wrap" style="vertical-align:top;" headers="d130765e415 d130765e433 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d130765e418 ">
              <p>One parent work order is created, a work order line item is created for each
                asset and relevant maintenance work rule, and one service appointment is created
                for the parent work order, even if the associated work type doesn’t have
                auto-create service appointment enabled. </p>
              <p>The exception is when the maintenance plan lacks any associated maintenance
                assets and solely has a plan-level maintenance work rule. In this scenario, the
                generation method is disregarded, and only a single work order is created.
                However, if the <strong class="uicontrol">Auto-create service appointment</strong> option is
                enabled, a service appointment is created for the parent work order.</p>
              <p><strong>Example:</strong> A maintenance plan with four assets, a generation time frame of 6
                months, and a frequency of 1 month produces: </p>
              <ul>
                <li>One work order each month, six work orders for 6 months.</li>

                <li>Four work order line items on each work order.</li>

                <li>A service appointment for each parent work order, 1 per month, and six work
                  orders for 6 months.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="One work order per asset" class="slds-cell-wrap" style="vertical-align:top;" headers="d130765e412 d130765e424 ">&nbsp;</td>

            <td data-label="One work order line item per asset" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d130765e412 d130765e427 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/resources-global/_corporate/images/checkmark.png" alt="selected"></span></td>

            <td data-label="One service appointment per work order" class="slds-cell-wrap" style="vertical-align:top;" headers="d130765e415 d130765e430 ">&nbsp;</td>

            <td data-label="One service appointment per work order line item" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d130765e415 d130765e433 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/resources-global/_corporate/images/checkmark.png" alt="selected"></span></td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d130765e418 ">
              <p>One parent work order is created, a work order line item is created for each
                asset and relevant maintenance work rule, and if the associated work type has
                auto-create service appointment enabled for work order line items, one service
                appointment is created for each work order line item.</p>
              <p><strong>Example:</strong> A maintenance plan with four assets, a generation time frame of 6
                months, and a frequency of 1 month produces: </p>
              <ul>
                <li>One work order each month, six work orders for 6 months.</li>

                <li>Four work order line items on each work order.</li>

                <li>If auto-create service appointment for work order line item is enabled on the
                  work type, a service appointment for each work order line item, four service
                  appointments per month, 24 work orders for 6 months.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Why Aren’t Service Appointment Due Dates Following Maintenance Plan Settings?

When a service appointment is created for a generated work order, the work type Due Date Offset overrides the due date set by the maintenance plan.

To avoid this override, create two work types, one for non-maintenance plan service appointments and another for maintenance plan service appointments. Leave the Due Date Offset empty in the work type for maintenance plan service appointments. For example, create a Site Survey work type with a Due Date Offset of 5 days and Site Survey - Maintenance Plan with Due Date Offset left empty.

## How Are Addresses Added to Work Orders?

You can automatically add an address to the work orders in an org. The address on the work order is then automatically added to any resulting service appointments. To determine the address, the work order or work order line item looks for an address to add in this order: the asset address, the visitor address on the asset's location, and then the shipping address on the maintenance plan account.

The address field on the work order or work order line item is populated only if:

- The **Populate Address for Work Orders or Work Order Line Items** permission is selected in Field Service Settings.
- The maintenance plan uses maintenance work rules.
- The generation method isn’t one work order line item per asset, and the service appointment isn’t one service appointment per work order.

Before you select this option, review the addresses for your assets, locations, and accounts. Make sure that the **City** and **State** fields are specified. Clean up the addresses so that they’re consistent with your maintenance plan conventions. For example, if all assets have an address or location address and use 1asset1WOLI and 1SA1WOLI, make sure all assets under the same maintenance plan have the same address or location address.

## How is the Work Order Subject Created?

The work order Subject field consists of the **Suggested Maintenance Date** and the **Asset** or **Account** fields from the maintenance plan. The subject is formatted as follows:

`Maintenance <Asset/Account/Empty>: <Suggested Maintenance Date>`

Where `<Asset/Account/Empty>` is based on the following precedence:

- If the asset field is available, it takes precedence and is used.
- If the asset field isn’t available, the account field is used.
- If the asset or account fields aren't available, the section is left empty.

## Which Language Is Used for the Work Order Subject?

The maintenance plan owner determines the language of the work order Subject. The org’s default language and the language of the user who creates the work orders don’t affect it.

The following rules apply:

- Active user with a language or locale set: The Subject uses the owner’s language and locale.
- Queue owner: The Subject uses the org’s default language.
- Inactive user or active user without a locale set: The Subject uses the org’s default language.

For example, if the maintenance plan owner is an active user with a German locale, the Subject is `Wartung Asset-A: 15. Januar 2026`. If the owner is a queue and the org’s default language is English, the Subject is `Maintenance Asset-A: January 15, 2026`.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note The language is determined when the work order is created. Later changes to the owner’s locale or edits to the work order don’t change the Subject.

## How Do I Change Generation Methods or Maintenance Schedules After Work Orders Are Generated?

If your maintenance plans have work orders or work order line items associated with them, changing their generation schedule on the maintenance asset or in the maintenance work rules isn’t recommended. To change maintenance plan generation frequencies, either delete the incomplete work orders and regenerate them. Or set an end date to expire the current maintenance plan and create one with the appropriate generation method and recurrences.

#### See Also

- [Set Up Field Service Maintenance Plans](https://help.salesforce.com/s/articleView?id=service.fs_create_maintenance.htm&release=264.0.0&type=5 "Create Field Service preventive maintenance plans for assets so your customers never miss a beat. With maintenance plans you define how often maintenance visits occur and generate work orders for future visits.")
- [Maintenance Plan Fields](https://help.salesforce.com/s/articleView?id=service.fs_maintenance_fields.htm&release=264.0.0&type=5 "Maintenance plans, maintenance assets, and maintenance work rules have the following fields. Sometimes you can't see or edit certain fields because of your page layout and field-level security settings.")
- [_Trailhead_: Field Service Preventive Maintenance](https://trailhead.salesforce.com/content/learn/modules/field_service_maint?trail_id=field_service)