---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: beb676aeadabfe63abe27dae526254444c0b85c31096b65af9ba6ff34f9651c8
title: Recommendations for Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_recommendations_for_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_recommendations_for_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a524fa6680ee8a17f9606f88007798982c0acafc437ce12598e64e1d61102b3
description: When setting up Timesheets and Labor Cost Optimization objects, understand their purpose and the best practices.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Recommendations for Objects

When setting up Timesheets and Labor Cost Optimization objects, understand their purpose and the best practices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions of Field Service Plus for Energy and Utilities, and all editions of Asset Service Lifecycle Management</td></tr></tbody></table>

You must turn on Field Service to access these objects. See [Set Up Field Service](https://help.salesforce.com/s/articleView?id=service.fs_setup_landing_build.htmandamp;type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:50%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31906e74">Entity Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31906e77">Purpose and Best Practices</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d31906e80">Required Setup/License</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Entity Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e74 ">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.eu_developer_guide.meta/eu_developer_guide/sforce_api_objects_timesheet.htm" target="_blank">Time Sheet</a>
            </td>

            <td data-label="Purpose and Best Practices" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e77 ">
              <p>Represents
                a schedule of a service resource's time in Field Service or Workforce Engagement. It's the
                time invested on work in 1 day (12:00 am - 11:59 pm). </p>
              <p style="margin-bottom:0;">Time Sheet is an input object that
                the technician creates in the mobile app. A technician can input a Vehicle/Vehicle
                Definition for the entire day's time sheet, which propagates to Time Sheet Entries.</p>
            </td>

            <td data-label="Required Setup/License" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e80 ">
              <a href="https://help.salesforce.com/s/articleView?id=service.fs_setup_landing_build.htm&amp;language=en_US" target="_blank">Set
                Up Field Service</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e74 ">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.eu_developer_guide.meta/eu_developer_guide/sforce_api_objects_timesheetentry.htm" target="_blank">Time Sheet Entry</a>
            </td>

            <td data-label="Purpose and Best Practices" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e77 ">
              <p>Represents a span of time that a service resource spends on a field service task.
              </p>
              <p>The main purpose of the Time Sheet Entry is to classify by the category picklist (for
                more details <a href="https://docs.google.com/document/d/1Ko7l00PjUaziu-JGRvcS0Phml-YKgDx2U_D0QhkLgJQ/edit?tab=t.0#heading=h.pwcfoayalvol" target="_blank">see Table 3</a>). Two ways to change a category are manual entry upon Time Sheet Entry
                creation or <a href="https://help.salesforce.com/s/articleView?id=service.fs_glba.htmandtype=5&amp;language=en_US" target="_blank">Geolocation-Based Actions</a>.</p>
              <p>Time Sheet Entry is an input
                object
                that technicians create in the mobile app.</p>
              <p>Time Sheet Entry associates time breakdown with Work
                Order/Work
                Order Line Item.</p>
              <p>Time Sheet Entry can be associated with a Job Expense Type (job code)
                and Cost
                Center from a financial management system.</p>
              <p style="margin-bottom:0;">Time Sheet Entry inherits information from
                the
                Vehicle/Vehicle Definition if specified in Time Sheet.</p>
            </td>

            <td data-label="Required Setup/License" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e80 ">
              <a href="https://help.salesforce.com/s/articleView?id=service.fs_setup_landing_build.htm&amp;language=en_US" target="_blank">Set
                Up
                Field Service</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e74 ">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.eu_developer_guide.meta/eu_developer_guide/sforce_api_objects_timesheetentryitem.htm" target="_blank">Time Sheet Entry Item</a>
            </td>

            <td data-label="Purpose and Best Practices" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e77 ">
              <p>Represents the details of the time sheet entry that is used by an Enterprise Asset
                Management system to pay the field service worker according to labor laws and company
                policy. </p>
              <p>Time Sheet Entry Item is an output object derived from Time Sheet Entries by
                using Business Rules Engine.</p>
              <p>Time Sheet Entry Item breaks down Time Sheet Entry by pay type if it changes (pay type
                maps to Pay Code in external systems).</p>
              <p style="margin-bottom:0;">Use Time Sheet Entry Item to pay field service worker according to labor laws and company
                policy through the financial management system.</p>
            </td>

            <td data-label="Required Setup/License" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e80 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=service.fs_setup_landing_build.htm&amp;language=en_US" target="_blank">Set
                  up Field Service</a>
              </p>
              <p style="margin-bottom:0;">LaborCostOptimizationPsl</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e74 ">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.eu_developer_guide.meta/eu_developer_guide/sforce_api_objects_costcenter.htm" target="_blank">Cost Center</a>
            </td>

            <td data-label="Purpose and Best Practices" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e77 ">
              <p>Represents the actual expenses that are compared against the available budget. </p>
              <p style="margin-bottom:0;">Cost
                Center is maintained in the financial management system and serves to easily map
                to that
                system.</p>
            </td>

            <td data-label="Required Setup/License" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e80 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=service.fs_setup_landing_build.htm&amp;language=en_US" target="_blank">Set up Field Service</a>
              </p>
              <p style="margin-bottom:0;">LaborCostOptimizationPsl</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e74 ">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_vehicledefinition.htm" target="_blank">Vehicle Definition</a>
            </td>

            <td data-label="Purpose and Best Practices" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e77 ">Represents information about a typical vehicle
              model.</td>

            <td data-label="Required Setup/License" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e80 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=service.fs_setup_landing_build.htm&amp;language=en_US" target="_blank">Set up Field Service</a>
              </p>
              <p style="margin-bottom:0;">LaborCostOptimizationPsl</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e74 ">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.automotive_cloud.meta/automotive_cloud/sforce_api_objects_vehicle.htm" target="_blank">Vehicle</a>
            </td>

            <td data-label="Purpose and Best Practices" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e77 ">Represents
              information about a specific
              vehicle.</td>

            <td data-label="Required Setup/License" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e80 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=service.fs_setup_landing_build.htm&amp;language=en_US" target="_blank">Set up Field Service</a>
              </p>
              <p style="margin-bottom:0;">LaborCostOptimizationPsl</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e74 ">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.eu_developer_guide.meta/eu_developer_guide/sforce_api_objects_timesheetwagetypesummary.htm" target="_blank">Time Sheet Wage Type Summary</a>
            </td>

            <td data-label="Purpose and Best Practices" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e77 ">
              <p>Represents a summary of the type of wages earned by a field service resource. </p>
              <p>Time
                Sheet Wage Type Summary is an output record from Timesheet, generated using Business Rules
                Engine and flows.</p>
              <p>Time Sheet Wage Type Summary is displayed in the mobile app with approved time summary
                for technicians (regular, time and a half, double time)</p>
              <p style="margin-bottom:0;">Note: DoubleTimeHours, RegularTimeHours, TimeandHalfHours are Double data type
                fields
                that can store decimal numbers.</p>
            </td>

            <td data-label="Required Setup/License" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e80 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=service.fs_setup_landing_build.htm&amp;language=en_US" target="_blank">Set up Field Service</a>
              </p>
              <p style="margin-bottom:0;">LaborCostOptimizationPsl</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e74 ">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.eu_developer_guide.meta/eu_developer_guide/sforce_api_objects_timesheetvalidationerror.htm" target="_blank">Time Sheet Validation Error</a>
            </td>

            <td data-label="Purpose and Best Practices" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e77 ">
              <p>Represents validation errors in time sheets and time sheet entries based on the rules
                defined by the admin. </p>
              <p>The validation errors support the supervisor while approving time
                sheets and ensure that labor union rules are
                followed</p>
              <p style="margin-bottom:0;">Time sheet validation errors are displayed in the desktop timesheet
                supervisor view and as a related list on timesheet objects.</p>
            </td>

            <td data-label="Required Setup/License" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e80 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=service.fs_setup_landing_build.htm&amp;language=en_US" target="_blank">Set up Field Service</a>
              </p>
              <p style="margin-bottom:0;">LaborCostOptimizationPsl</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e74 ">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.field_service_dev.meta/field_service_dev/sforce_api_objects_worktype.htm" target="_blank">Work Type</a>
            </td>

            <td data-label="Purpose and Best Practices" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e77 ">
              <p>Represents a type of work to be performed in Field Service and Lightning Scheduler.
                Work types are templates that can be applied to work order or work order line items. </p>
              <p style="margin-bottom:0;">Time
                Sheet Entry's Job Expense Type and Cost Center can be inferred from Work Type, Work Order,
                or Work Order Line Item's Job Expense Type and Cost Center.</p>
            </td>

            <td data-label="Required Setup/License" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e80 ">
              <a href="https://help.salesforce.com/s/articleView?id=service.fs_setup_landing_build.htm&amp;language=en_US" target="_blank">Set up Field Service</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e74 ">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.field_service_dev.meta/field_service_dev/sforce_api_objects_workorder.htm" target="_blank">Work Order</a>
            </td>

            <td data-label="Purpose and Best Practices" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e77 ">
              <p>Represents field service work to be performed for a customer. </p>
              <p style="margin-bottom:0;">Time Sheet Entry's
                Job Expense Type and Cost Center can be inferred from Work Type,Work Order, or Work Order
                Line Item's Job Expense Type and Cost Center.</p>
            </td>

            <td data-label="Required Setup/License" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e80 ">
              <a href="https://help.salesforce.com/s/articleView?id=service.fs_setup_landing_build.htm&amp;language=en_US" target="_blank">Set up Field Service</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e74 ">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.eu_developer_guide.meta/eu_developer_guide/sforce_api_objects_workorderlineitem.htm" target="_blank">Work Order Line Item</a>
            </td>

            <td data-label="Purpose and Best Practices" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e77 ">
              <p>Represents a subtask on a work order in field service. </p>
              <p style="margin-bottom:0;">Time Sheet Entry's Job
                Expense Type and Cost Center can be inferred from Work Type/Work Order Line Item's Job
                Expense Type and Cost Center</p>
            </td>

            <td data-label="Required Setup/License" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e80 ">
              <a href="https://help.salesforce.com/s/articleView?id=service.fs_setup_landing_build.htm&amp;language=en_US" target="_blank">Set up Field Service</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e74 ">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.field_service_dev.meta/field_service_dev/sforce_api_objects_servicecrewmember.htm" target="_blank">Service Crew Member</a>
            </td>

            <td data-label="Purpose and Best Practices" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e77 ">
              <p>Represents a technician service resource that belongs to a service crew. It's the
                junction object between Service Resource and Crew. </p>
              <p style="margin-bottom:0;">Designate the crew leader by using the
                ServiceCrewMember.isLeader boolean.</p>
            </td>

            <td data-label="Required Setup/License" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e80 ">
              <a href="https://help.salesforce.com/s/articleView?id=service.fs_setup_landing_build.htm&amp;language=en_US" target="_blank">Set up Field Service</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e74 ">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.eu_developer_guide.meta/eu_developer_guide/sforce_api_objects_serviceresource.htm" target="_blank">Service Resource</a>
            </td>

            <td data-label="Purpose and Best Practices" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e77 ">
              <p>Represents
                a service technician or service crew in Field Service and Salesforce Scheduler, or an agent
                in Workforce Engagement. </p>
              <p style="margin-bottom:0;">Designate Pay Grade on Service Resource for accurate time sheet
                rule
                validation.</p>
            </td>

            <td data-label="Required Setup/License" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e80 ">
              <a href="https://help.salesforce.com/s/articleView?id=service.fs_setup_landing_build.htm&amp;language=en_US" target="_blank">Set up Field Service</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e74 ">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.eu_developer_guide.meta/eu_developer_guide/sforce_api_objects_serviceresourcecostrule.htm" target="_blank">Service Resource Cost Rule</a>
            </td>

            <td data-label="Purpose and Best Practices" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e77 ">
              <p>Represents the rules that validate the time based on labor union laws and local
                regulations. Service Resource Cost Rules are also used to calculate the value of a meal or
                equivalent gifts awarded to the field service worker. </p>
              <p>Stores the Business Rules Engine
                expression for calculating time sheet error/meals/gifts in the Rule
                field.</p>
              <p>Business
                Rules Engine logic is derived from labor union agreements. Every Service Resource Cost Rule
                is associated with a Labor Union. </p>
              <p style="margin-bottom:0;">ApexClass field represents a
                custom Apex class that can serve as a rule to validate timesheets or provide input to an
                expression set defined in the Rule field</p>
            </td>

            <td data-label="Required Setup/License" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e80 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=service.fs_setup_landing_build.htm&amp;language=en_US" target="_blank">Set up Field Service</a>
              </p>
              <p style="margin-bottom:0;">LaborCostOptimizationPsl</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e74 ">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.eu_developer_guide.meta/eu_developer_guide/sforce_api_objects_jobexpensetype.htm" target="_blank">Job Expense Type</a>
            </td>

            <td data-label="Purpose and Best Practices" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e77 ">
              <p>Represents a unique expense type associated with a standard job in an organization,
                which is used to measure the job costs and budget. </p>
              <p style="margin-bottom:0;">Job Expense Type maps the job code in
                the financial management system to the Time Sheet Entry</p>
            </td>

            <td data-label="Required Setup/License" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e80 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=service.fs_setup_landing_build.htm&amp;language=en_US" target="_blank">Set up Field Service</a>
              </p>
              <p style="margin-bottom:0;">LaborCostOptimizationPsl</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e74 ">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.eu_developer_guide.meta/eu_developer_guide/sforce_api_objects_overtimetype.htm" target="_blank">Overtime Type</a>
            </td>

            <td data-label="Purpose and Best Practices" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e77 ">
              <p>Represents the overtime type code used to categorize overtime labor costs in the
                Enterprise Resource Planning system. </p>
              <p>Overtime Type maps the overtime code in the
                financial management system to the Time Sheet
                Entry.</p>
              <p style="margin-bottom:0;">Use Overtime Type for
                l.abor
                cost optimization
                downstream</p>
            </td>

            <td data-label="Required Setup/License" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e80 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=service.fs_setup_landing_build.htm&amp;language=en_US" target="_blank">Set up Field Service</a>
              </p>
              <p style="margin-bottom:0;">LaborCostOptimizationPsl</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e74 ">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.eu_developer_guide.meta/eu_developer_guide/sforce_api_objects_overtimeapprover.htm" target="_blank">Overtime Approver</a>
            </td>

            <td data-label="Purpose and Best Practices" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e77 ">Represents a person who approves overtime hours. </td>

            <td data-label="Required Setup/License" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e80 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=service.fs_setup_landing_build.htm&amp;language=en_US" target="_blank">Set up Field Service</a>
              </p>
              <p style="margin-bottom:0;">LaborCostOptimizationPsl</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e74 ">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.eu_developer_guide.meta/eu_developer_guide/sforce_api_objects_paytype.htm" target="_blank">Pay Type</a>
            </td>

            <td data-label="Purpose and Best Practices" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e77 ">
              <p>Represents the type of pay provided to the field service worker that determines the
                hourly rate based on a labor agreement. </p>
              <p style="margin-bottom:0;">Pay Type maps the pay code in the financial
                management system to the Time Sheet Entry
                Item.</p>
            </td>

            <td data-label="Required Setup/License" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e80 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=service.fs_setup_landing_build.htm&amp;language=en_US" target="_blank">Set up Field Service</a>
              </p>
              <p style="margin-bottom:0;">LaborCostOptimizationPsl</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e74 ">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/sforce_api_objects_paygrade.htm" target="_blank">Pay Grade</a>
            </td>

            <td data-label="Purpose and Best Practices" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e77 ">
              <p>Represents a range of positions that require sufficiently similar responsibilities and
                competencies, and are associated with a common pay band. </p>
              <p style="margin-bottom:0;">Pay Grade maps the Wage
                Classification in the financial management system to
                the Time Sheet.</p>
            </td>

            <td data-label="Required Setup/License" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e80 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=service.fs_setup_landing_build.htm&amp;language=en_US" target="_blank">Set up Field Service</a>
              </p>
              <p style="margin-bottom:0;">LaborCostOptimizationPsl</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e74 ">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.eu_developer_guide.meta/eu_developer_guide/sforce_api_objects_supplementalcompensation.htm" target="_blank">Supplemental Compensation</a>
            </td>

            <td data-label="Purpose and Best Practices" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e77 ">
              <p>Represents the meals or equivalent gifts awarded to the field service worker according
                to the labor laws and company policies. </p>
              <p>This value is derived from Time Sheet and Time
                Sheet Entry by using Business Rules Engine logic based on labor laws, labor union agreement
                stored in Service Resource Cost Rule. </p>
              <p style="margin-bottom:0;">You can also manually enter values in Supplemental
                Compensation.</p>
            </td>

            <td data-label="Required Setup/License" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e80 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=service.fs_setup_landing_build.htm&amp;language=en_US" target="_blank">Set up Field Service</a>
              </p>
              <p style="margin-bottom:0;">LaborCostOptimizationPsl</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e74 ">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.eu_developer_guide.meta/eu_developer_guide/sforce_api_objects_laborunion.htm" target="_blank">Labor Union</a>
            </td>

            <td data-label="Purpose and Best Practices" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e77 ">Represents
              the labor union organization that field technician is associated with. This association
              decides the wage classification, pay type, overtime code, supplemental compensation, and
              wage calculation rules. </td>

            <td data-label="Required Setup/License" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e80 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=service.fs_setup_landing_build.htm&amp;language=en_US" target="_blank">Set up Field Service</a>
              </p>
              <p style="margin-bottom:0;">LaborCostOptimizationPsl</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e74 ">
              <a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_user.htm" target="_blank">User</a>
            </td>

            <td data-label="Purpose and Best Practices" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e77 ">Represents
              a user in your organization. </td>

            <td data-label="Required Setup/License" class="slds-cell-wrap" style="vertical-align:top;" headers="d31906e80 ">
              <a href="https://help.salesforce.com/s/articleView?id=service.fs_setup_landing_build.htm&amp;language=en_US" target="_blank">Set up Field Service</a>
            </td>

          </tr>
        </tbody>
      </table>