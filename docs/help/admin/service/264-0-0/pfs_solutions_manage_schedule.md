---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a88e15ff4f67239b0ed98e6895cc4e09f71a43356ba0ded3a7d4da12dd31c443
title: Manage the Field Service Schedule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_solutions_manage_schedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_solutions_manage_schedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0530b9cab860e6ca36f5238f72fac28a4c67cb35775cd81f49e49701b1e5afb5
description: Learn how to create schedules for your workforce, and manage them when unexpected events occur. Discover the tools that Field Service provides to help you create optimal schedules that fit your business constraints and goals.
products:
  - Field Service
release: "264"
---
# Manage the Field Service Schedule

Learn how to create schedules for your workforce, and manage them when unexpected events occur. Discover the tools that Field Service provides to help you create optimal schedules that fit your business constraints and goals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

Consider these related jobs when managing the Field Service schedule.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:40%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141655e85">I WANT TO…</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141655e88">HOW DO I DO THIS?</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141655e91">PERSONA</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d141655e94">INDUSTRIES CATEGORIES</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="I WANT TO…" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e85 ">Schedule or reschedule a single appointment.</td>

          <td data-label="HOW DO I DO THIS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e88 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_global_actions.htm&amp;type=5&amp;language=en_US" target="_blank">Customize Appointment Booking
                Settings</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_sliding_service_appointment.htm&amp;type=5&amp;language=en_US" target="_blank">Enable Service Appointment
                Sliding</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_booking.htm&amp;type=5&amp;language=en_US" target="_blank">Schedule Appointments from the Record
                Feed</a>
            </p>
          </td>

          <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e91 ">Call Center Rep</td>

          <td data-label="INDUSTRIES CATEGORIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e94 ">
            <ul>
              <li>Communication, Media, and Technology</li>

              <li>Education</li>

              <li>Energy and Utilities</li>

              <li>Engineering and Construction</li>

              <li>Financial Services</li>

              <li>Healthcare and Life Sciences</li>

              <li>Manufacturing and Automotive</li>

              <li>Retail and Consumer Goods</li>

              <li>Travel, Transport, and Hospitality</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="I WANT TO…" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e85 ">Schedule or reschedule a service appointment.</td>

          <td data-label="HOW DO I DO THIS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e88 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_booking.htm&amp;type=5&amp;language=en_US" target="_blank">Schedule Appointments from the Record
                Feed</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_manually.htm&amp;type=5&amp;language=en_US" target="_blank">Schedule Appointments from the
                Classic Dispatch Console</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_create_custom_actions.htm&amp;type=5&amp;language=en_US" target="_blank">Create Custom Actions for the Field
                Service Classic Dispatch Console</a>
            </p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=service.pfs_custom_permissions.htm&amp;type=5&amp;language=en_US" target="_blank">Set Custom Permissions for Field
                Service</a> (Candidates action in the Classic Dispatch Console Gantt appointment list)</p>
          </td>

          <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e91 ">Dispatcher</td>

          <td data-label="INDUSTRIES CATEGORIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e94 ">
            <ul>
              <li>Communication, Media, and Technology</li>

              <li>Education</li>

              <li>Energy and Utilities</li>

              <li>Engineering and Construction</li>

              <li>Financial Services</li>

              <li>Healthcare and Life Sciences</li>

              <li>Manufacturing and Automotive</li>

              <li>Retail and Consumer Goods</li>

              <li>Travel, Transport, and Hospitality</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="I WANT TO…" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e85 ">Schedule several service appointments from the Classic Dispatch Console.</td>

          <td data-label="HOW DO I DO THIS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e88 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_manually.htm&amp;type=5&amp;language=en_US" target="_blank">Schedule Appointments from the
                Classic Dispatch Console</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_map_polygons.htm&amp;type=5&amp;language=en_US" target="_blank">Create and Manage Map
                Polygons</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization.htm&amp;type=5&amp;language=en_US" target="_blank">Manage Field Service
                Optimization</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_in_day_optimization.htm&amp;type=5&amp;language=en_US" target="_blank">Optimize Today’s Field Service
                Schedule</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_resource_optimization_user.htm&amp;type=5&amp;language=en_US" target="_blank">Optimize a Single Field Service
                Resource’s Schedule</a>
            </p>
          </td>

          <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e91 ">Dispatcher</td>

          <td data-label="INDUSTRIES CATEGORIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e94 ">
            <ul>
              <li>Communication, Media, and Technology</li>

              <li>Education</li>

              <li>Energy and Utilities</li>

              <li>Engineering and Construction</li>

              <li>Healthcare and Life Sciences</li>

              <li>Manufacturing and Automotive</li>

              <li>Retail and Consumer Goods</li>

              <li>Travel, Transport, and Hospitality</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="I WANT TO…" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e85 ">Schedule work based on priority so that emergency and high-priority appointments get
            scheduled first. Or, optimize appointments using Priorities.</td>

          <td data-label="HOW DO I DO THIS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e88 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_emergency.htm&amp;type=5&amp;language=en_US" target="_blank">Schedule Emergency
                Appointments</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_reshuffling.htm&amp;type=5&amp;language=en_US" target="_blank">Reshuffle Service Appointments in Field
                Service</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_priority.htm&amp;type=5&amp;language=en_US" target="_blank">Schedule Appointments Using
                Priorities</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_filter.htm&amp;type=5&amp;language=en_US" target="_blank">Filter the Gantt in Field
                Service</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_priority_optimization.htm&amp;type=5&amp;language=en_US" target="_blank">Optimize Field Service Appointments
                Using Priorities</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization.htm&amp;type=5&amp;language=en_US" target="_blank">Manage Field Service
                Optimization</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_in_day_optimization.htm&amp;type=5&amp;language=en_US" target="_blank">Optimize Today’s Field Service
                Schedule</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_resource_optimization_user.htm&amp;type=5&amp;language=en_US" target="_blank">Optimize a Single Field Service
                Resource’s Schedule</a>
            </p>
          </td>

          <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e91 ">&nbsp;</td>

          <td data-label="INDUSTRIES CATEGORIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e94 ">
            <ul>
              <li>Communication, Media, and Technology</li>

              <li>Education</li>

              <li>Energy and Utilities</li>

              <li>Engineering and Construction</li>

              <li>Financial Services</li>

              <li>Healthcare and Life Sciences</li>

              <li>Manufacturing and Automotive</li>

              <li>Retail and Consumer Goods</li>

              <li>Travel, Transport, and Hospitality</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="I WANT TO…" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e85 ">Optimize the schedule and fix schedule violations such as schedule overlaps, and
            gaps.</td>

          <td data-label="HOW DO I DO THIS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e88 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_fix_overlaps_parent.htm&amp;type=5&amp;language=en_US" target="_blank">Manage Field Service Scheduling
                Overlaps</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_enhanced_fix_schedule_overlaps_flow.htm&amp;type=5&amp;language=en_US" target="_blank">Fix Overlaps by Using an Automated
                Scheduling Flow (Beta)</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_fill_schedule.htm&amp;type=5&amp;language=en_US" target="_blank">Fill Schedule Gaps in Field
                Service</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization.htm&amp;type=5&amp;language=en_US" target="_blank">Manage Field Service
                Optimization</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_in_day_optimization.htm&amp;type=5&amp;language=en_US" target="_blank">Optimize Today’s Field Service
                Schedule</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_resource_optimization_user.htm&amp;type=5&amp;language=en_US" target="_blank">Optimize a Single Field Service
                Resource’s Schedule</a>
            </p>
          </td>

          <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e91 ">Admin</td>

          <td data-label="INDUSTRIES CATEGORIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e94 ">
            <ul>
              <li>Communication, Media, and Technology</li>

              <li>Energy and Utilities</li>

              <li>Engineering and Construction</li>

              <li>Financial Services</li>

              <li>Healthcare and Life Sciences</li>

              <li>Manufacturing and Automotive</li>

              <li>Retail and Consumer Goods</li>

              <li>Travel, Transport, and Hospitality</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="I WANT TO…" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e85 ">Automate scheduling and rescheduling of service appointments.</td>

          <td data-label="HOW DO I DO THIS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e88 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_auto.htm&amp;type=5&amp;language=en_US" target="_blank">Schedule an Appointment
                Automatically</a>
            </p>
            <p>
              <a href="https://developer.salesforce.com/docs/atlas.en-us.250.0.field_service_dev.meta/field_service_dev/apex_class_FSL_ScheduleService.htm" target="_blank">Scheduling APIs - ScheduleService
                Class</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_set_up_jobs_enhanced.htm&amp;type=5&amp;language=en_US" target="_blank">Manage Scheduled Jobs in Field
                Service</a>
            </p>
          </td>

          <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e91 ">Admin</td>

          <td data-label="INDUSTRIES CATEGORIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e94 ">
            <ul>
              <li>Communication, Media, and Technology</li>

              <li>Education</li>

              <li>Energy and Utilities</li>

              <li>Engineering and Construction</li>

              <li>Financial Services</li>

              <li>Healthcare and Life Sciences</li>

              <li>Manufacturing and Automotive</li>

              <li>Retail and Consumer Goods</li>

              <li>Travel, Transport, and Hospitality</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="I WANT TO…" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e85 ">Make sure that travel time calculations are accurate.</td>

          <td data-label="HOW DO I DO THIS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e88 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_streetlevelrouting.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Routing for Travel Time
                Calculations</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_travel_modes_set_up.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Travel Modes</a>
            </p>
          </td>

          <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e91 ">Admin</td>

          <td data-label="INDUSTRIES CATEGORIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e94 ">
            <ul>
              <li>Communication, Media, and Technology</li>

              <li>Energy and Utilities</li>

              <li>Engineering and Construction</li>

              <li>Financial Services</li>

              <li>Healthcare and Life Sciences</li>

              <li>Manufacturing and Automotive</li>

              <li>Retail and Consumer Goods</li>

              <li>Travel, Transport, and Hospitality</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="I WANT TO…" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e85 ">Visualize work priorities, types of jobs, statuses, and due dates, and manage
            exceptions, for example, service appointments that are awaiting an action from the
            dispatcher, or marked In Jeopardy and aren’t canceled.</td>

          <td data-label="HOW DO I DO THIS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e88 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_tab_and_console.htm&amp;type=5&amp;language=en_US" target="_blank">Work in the Field Service Classic Dispatch Console</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_gantt.htm&amp;type=5&amp;language=en_US" target="_blank">Work in the Field Service Classic Dispatch Console Gantt</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_create_gantt_palettes.htm&amp;type=5&amp;language=en_US" target="_blank">Color-Code the Gantt</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_map.htm&amp;type=5&amp;language=en_US" target="_blank">Working in the Field Service Classic Dispatch Console Map</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_customize_dc.htm&amp;type=5&amp;language=en_US" target="_blank">Customize the Field Service Classic Dispatch Console</a>
            </p>
          </td>

          <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e91 ">Dispatcher</td>

          <td data-label="INDUSTRIES CATEGORIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e94 ">
            <ul>
              <li>Communication, Media, and Technology</li>

              <li>Education</li>

              <li>Energy and Utilities</li>

              <li>Engineering and Construction</li>

              <li>Financial Services</li>

              <li>Healthcare and Life Sciences</li>

              <li>Manufacturing and Automotive</li>

              <li>Travel, Transport, and Hospitality</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="I WANT TO…" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e85 ">Schedule work that’s geographically close together by bundling service appointments or
            grouping appointments located at the same site, for example, deliveries in an apartment
            complex.</td>

          <td data-label="HOW DO I DO THIS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e88 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Field Service Appointment
                Bundling</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives.htm&amp;type=5&amp;language=en_US" target="_blank">Create and Manage Field Service Objectives</a>
            </p>
          </td>

          <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e91 ">Admin</td>

          <td data-label="INDUSTRIES CATEGORIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e94 ">
            <ul>
              <li>Communication, Media, and Technology</li>

              <li>Education</li>

              <li>Energy and Utilities</li>

              <li>Financial Services</li>

              <li>Healthcare and Life Sciences</li>

              <li>Manufacturing and Automotive</li>

              <li>Retail and Consumer Goods</li>

              <li>Travel, Transport, and Hospitality</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="I WANT TO…" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e85 ">Schedule work to myself (field resource self-assignment).</td>

          <td data-label="HOW DO I DO THIS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e88 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=service.mfs_overview_lwc.htm&amp;type=5&amp;language=en_US" target="_blank">Customize and Extend the Field Service
                Mobile App with Lightning Web Components</a>
            </p>
          </td>

          <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e91 ">Admin</td>

          <td data-label="INDUSTRIES CATEGORIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e94 ">
            <ul>
              <li>Communication, Media, and Technology</li>

              <li>Education</li>

              <li>Energy and Utilities</li>

              <li>Engineering and Construction</li>

              <li>Financial Services</li>

              <li>Healthcare and Life Sciences</li>

              <li>Manufacturing and Automotive</li>

              <li>Retail and Consumer Goods</li>

              <li>Travel, Transport, and Hospitality</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="I WANT TO…" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e85 ">Define the hours that my customer is available for work to be performed at their
            location.</td>

          <td data-label="HOW DO I DO THIS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e88 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_visiting_hours.htm&amp;type=5&amp;language=en_US" target="_blank">Work Rule Type: Service Appointment
                Visiting Hours</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=service.fs_oh_considerations.htm&amp;type=5&amp;language=en_US" target="_blank">Guidelines for Creating Operating Hours
                for Field Service</a>
            </p>
          </td>

          <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e91 ">Admin</td>

          <td data-label="INDUSTRIES CATEGORIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e94 ">
            <ul>
              <li>Communication, Media, and Technology</li>

              <li>Education</li>

              <li>Energy and Utilities</li>

              <li>Financial Services</li>

              <li>Healthcare and Life Sciences</li>

              <li>Manufacturing and Automotive</li>

              <li>Retail and Consumer Goods</li>

              <li>Travel, Transport, and Hospitality</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="I WANT TO…" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e85 ">Fix the schedule for one service resource when last-minute developments occur like
            canceled jobs, lateness, or emergencies.</td>

          <td data-label="HOW DO I DO THIS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e88 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_resource_optimization_user.htm&amp;type=5&amp;language=en_US" target="_blank">Optimize a Single Field Service
                Resource’s Schedule</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_enhanced_fix_schedule_overlaps_flow.htm&amp;type=5&amp;language=en_US" target="_blank">Fix Overlaps by Using an Automated
                Scheduling Flow (Beta)</a>
            </p>
          </td>

          <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e91 ">&nbsp;</td>

          <td data-label="INDUSTRIES CATEGORIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e94 ">
            <ul>
              <li>Communication, Media, and Technology</li>

              <li>Education</li>

              <li>Energy and Utilities</li>

              <li>Engineering and Construction</li>

              <li>Financial Services</li>

              <li>Healthcare and Life Sciences</li>

              <li>Manufacturing and Automotive</li>

              <li>Retail and Consumer Goods</li>

              <li>Travel, Transport, and Hospitality</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="I WANT TO…" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e85 ">Schedule interdependent or related jobs to multiple service resources.</td>

          <td data-label="HOW DO I DO THIS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e88 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.fs_create_crews.htm&amp;type=5&amp;language=en_US" target="_blank">Create Service Crews</a>
            </p>
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_set_up_crew_management.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Crew Management</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_complex_work.htm&amp;type=5&amp;language=en_US" target="_blank">Complex Work in Field Service</a>
            </p>
          </td>

          <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e91 ">Admin</td>

          <td data-label="INDUSTRIES CATEGORIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e94 ">
            <ul>
              <li>Communication, Media, and Technology</li>

              <li>Education</li>

              <li>Energy and Utilities</li>

              <li>Engineering and Construction</li>

              <li>Financial Services</li>

              <li>Healthcare and Life Sciences</li>

              <li>Manufacturing and Automotive</li>

              <li>Travel, Transport, and Hospitality</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="I WANT TO…" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e85 ">Make sure that service appointments occur in a specific sequence.</td>

          <td data-label="HOW DO I DO THIS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e88 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_complex_work.htm&amp;type=5&amp;language=en_US" target="_blank">Complex Work in Field Service</a>
            </p>
          </td>

          <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e91 ">Admin</td>

          <td data-label="INDUSTRIES CATEGORIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e94 ">
            <ul>
              <li>Communication, Media, and Technology</li>

              <li>Education</li>

              <li>Energy and Utilities</li>

              <li>Engineering and Construction</li>

              <li>Financial Services</li>

              <li>Healthcare and Life Sciences</li>

              <li>Manufacturing and Automotive</li>

              <li>Retail and Consumer Goods</li>

              <li>Travel, Transport, and Hospitality</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="I WANT TO…" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e85 ">Limit the number of service appointments that a service resource is assigned in 1
            day.</td>

          <td data-label="HOW DO I DO THIS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e88 ">
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_count.htm&amp;release=264.0.0&amp;type=5" title="Use a Field Service Apex Count work rule to restrict appointment scheduling based on assignments, hours worked, or a custom value. It’s a great way to prevent overloading your workers or their vehicles.">Work Rule Type: Count Rule</a>
            </p>
          </td>

          <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e91 ">Admin</td>

          <td data-label="INDUSTRIES CATEGORIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e94 ">
            <ul>
              <li>Communication, Media, and Technology</li>

              <li>Energy and Utilities</li>

              <li>Engineering and Construction</li>

              <li>Healthcare and Life Sciences</li>

              <li>Manufacturing and Automotive</li>

              <li>Retail and Consumer Goods</li>

              <li>Travel, Transport, and Hospitality</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="I WANT TO…" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e85 ">Define service resource preferences for customers and specific jobs.</td>

          <td data-label="HOW DO I DO THIS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e88 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=service.fs_resource_preferences.htm&amp;type=5&amp;language=en_US" target="_blank">Add Service Resource Preferences in
                Field Service</a>
            </p>
          </td>

          <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e91 ">Admin</td>

          <td data-label="INDUSTRIES CATEGORIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e94 ">
            <ul>
              <li>Communication, Media, and Technology</li>

              <li>Energy and Utilities</li>

              <li>Engineering and Construction</li>

              <li>Healthcare and Life Sciences</li>

              <li>Manufacturing and Automotive</li>

              <li>Retail and Consumer Goods</li>

              <li>Travel, Transport, and Hospitality</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="I WANT TO…" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e85 ">Schedule work based on priority.</td>

          <td data-label="HOW DO I DO THIS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e88 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_priority.htm&amp;type=5&amp;language=en_US" target="_blank">Schedule Appointments Using
                Priorities</a>
            </p>
          </td>

          <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e91 ">Admin</td>

          <td data-label="INDUSTRIES CATEGORIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e94 ">
            <ul>
              <li>Communication, Media, and Technology</li>

              <li>Education</li>

              <li>Energy and Utilities</li>

              <li>Engineering and Construction</li>

              <li>Financial Services</li>

              <li>Healthcare and Life Sciences</li>

              <li>Manufacturing and Automotive</li>

              <li>Retail and Consumer Goods</li>

              <li>Travel, Transport, and Hospitality</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="I WANT TO…" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e85 ">Limit the amount of work that can be scheduled in a service territory to reserve
            capacity for unplanned or other work.</td>

          <td data-label="HOW DO I DO THIS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e88 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.fs_workcapacitylimits.htm&amp;type=5&amp;language=en_US" target="_blank">Manage Work Capacity in Field
                Service</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=service.fs_work_capacity_setup.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Field Service Work
                Capacity</a>
            </p>
          </td>

          <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e91 ">Admin</td>

          <td data-label="INDUSTRIES CATEGORIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e94 ">
            <ul>
              <li>Communication, Media, and Technology</li>

              <li>Education</li>

              <li>Energy and Utilities</li>

              <li>Engineering and Construction</li>

              <li>Financial Services</li>

              <li>Healthcare and Life Sciences</li>

              <li>Manufacturing and Automotive</li>

              <li>Retail and Consumer Goods</li>

              <li>Travel, Transport, and Hospitality</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="I WANT TO…" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e85 ">Automate dispatching of work to mobile workers.</td>

          <td data-label="HOW DO I DO THIS?" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e88 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_dispatch_drip_feed.htm&amp;type=5&amp;language=en_US" target="_blank">Drip Feed Field Service
                Appointments</a>
            </p>
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=service.pfs_dispatch_auto.htm&amp;type=5&amp;language=en_US" target="_blank">Auto-Dispatch Service
                Resources</a>
            </p>
          </td>

          <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e91 ">Admin</td>

          <td data-label="INDUSTRIES CATEGORIES" class="slds-cell-wrap" style="vertical-align:top;" headers="d141655e94 ">
            <ul>
              <li>Communication, Media, and Technology</li>

              <li>Education</li>

              <li>Energy and Utilities</li>

              <li>Engineering and Construction</li>

              <li>Financial Services</li>

              <li>Healthcare and Life Sciences</li>

              <li>Manufacturing and Automotive</li>

              <li>Retail and Consumer Goods</li>

              <li>Travel, Transport, and Hospitality</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>