---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79e77d73843b2815fac565f6f79574b9985c1a4a315c258685d9d2bbc8687ce7
title: Features, Predefined Components, and Sample Data of Actionable Event Orchestration for Connected Vehicles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_aeo_vehicle_sf_go_solution_predefined_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_aeo_vehicle_sf_go_solution_predefined_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51179b4b679a4f3bedfcc187f656cce3e8b5b5dba00ea9d7e524ecc77cf4292b
description: Actionable Event Orchestration for Connected Vehicles is a comprehensive toolkit designed to accelerate your feature deployment. It combines standard Automotive features with sample data to get your solution up and running in minutes.
products:
  - Automotive
release: "264"
---
# Features, Predefined Components, and Sample Data of Actionable Event Orchestration for Connected Vehicles

Actionable Event Orchestration for Connected Vehicles is a comprehensive toolkit designed to accelerate your feature deployment. It combines standard Automotive features with sample data to get your solution up and running in minutes.

Actionable Event Orchestration for Connected Vehicles includes these features for comprehensive actionable event orchestration management. These feature prefs are turned on automatically when you install Actionable Event Orchestration for Connected Vehicles.

- Automotive
- Actionable Event Orchestration
- Vehicle Connected Services
- Event Orchestration Decision Table
- Context Definitions
- Automotive Scheduler

This solution installs the following required metadata for the Critical Failure and Service Alerts, Asset Registration, and Service Appointment features:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67224e66">Feature Bundle</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67224e69">Artefact Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67224e72">Artefact Name</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Feature Bundle" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d67224e66 ">
            <p style="margin-bottom:0;">Base Bundle</p>
          </td>

          <td data-label="Artefact Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e69 ">Context Definition</td>

          <td data-label="Artefact Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e72 ">PredictiveMaintainance</td>

        </tr>
        <tr class="">
          <td data-label="Artefact Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e69 ">Expression Set Definition</td>

          <td data-label="Artefact Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e72 ">AssetRegistrationUpdateTemplate</td>

        </tr>
        <tr class="">
          <td data-label="Artefact Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e69 ">Flow</td>

          <td data-label="Artefact Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e72 ">
            <ul>
              <li>
                <p>Create Asset Milestone Records</p>
              </li>

              <li>
                <p>Create Asset Entitlement Records</p>
              </li>

              <li>
                <p>Create Asset Warranty Records</p>
              </li>

              <li>
                <p>Create Records For Asset Registration Event</p>
              </li>

              <li>
                <p>Schedule Service Appointments for Actionable Events</p>
              </li>

              <li>
                <p>Update Records For Asset Registration Event</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Artefact Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e69 ">Custom Permission Set</td>

          <td data-label="Artefact Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e72 ">AutoSchedulerPermSet, that has the Salesforce Scheduler license</td>

        </tr>
        <tr class="">
          <td data-label="Feature Bundle" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d67224e66 ">Asset Registration</td>

          <td data-label="Artefact Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e69 ">Actionable Event Orchestration Definition</td>

          <td data-label="Artefact Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e72 ">Create Records for Asset Registration</td>

        </tr>
        <tr class="">
          <td data-label="Artefact Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e69 ">Actionable Event Type Definition</td>

          <td data-label="Artefact Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e72 ">Predictive_Maintainence_Critical_Asset_Failure</td>

        </tr>
        <tr class="">
          <td data-label="Artefact Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e69 ">Expression Set Definition</td>

          <td data-label="Artefact Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e72 ">Predictive_Maintainance_Critical_Asset_Failure</td>

        </tr>
        <tr class="">
          <td data-label="Artefact Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e69 ">Expression Set Definition Version </td>

          <td data-label="Artefact Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e72 ">Predictive_Maintainance_Critical_Asset_Failure_V1</td>

        </tr>
        <tr class="">
          <td data-label="Feature Bundle" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67224e66 ">Service Appointment</td>

          <td data-label="Artefact Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e69 ">Actionable Event Orchestration Definition</td>

          <td data-label="Artefact Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e72 ">Service Appointment for Faults</td>

        </tr>
        <tr class="">
          <td data-label="Artefact Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e69 ">Actionable Event Type Definition </td>

          <td data-label="Artefact Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e72 ">Service_AppointmentVehicle</td>

        </tr>
      </tbody>
    </table>

This solution includes validation and deployment of sample data to set up the prerequisites for the actionable event orchestration templates seamlessly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67224e243">Category</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67224e246">Record Count</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67224e249">Key Sample Data Details</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e243 ">Account</td>

          <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e246 ">1</td>

          <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e249 ">
            <p>Automotive dealership account named Neo Gen EV Auto</p>
            <p>To view this data:</p>
            <ul>
              <li>
                <p>From the App Launcher, find, and select <strong>Accounts</strong>.</p>
              </li>

              <li>
                <p>Click a record to view its details.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e243 ">Asset</td>

          <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e246 ">1</td>

          <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e249 ">
            <p>Neogen car named Neo Ionic EV 2020 NJ</p>
            <p>To view this data:</p>
            <ul>
              <li>
                <p>From the App Launcher, find, and select <strong>Assets</strong>.</p>
              </li>

              <li>
                <p>Click a record to view its details.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e243 ">Product</td>

          <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e246 ">1</td>

          <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e249 ">
            <p>Neogen asset named Neo Ionic EV CD4 2020 VXi</p>
            <p>To view this data:</p>
            <ul>
              <li>
                <p>From the App Launcher, search, and select <strong>Products</strong>.</p>
              </li>

              <li>
                <p>Click a record to view its details.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e243 ">Vehicle</td>

          <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e246 ">1</td>

          <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e249 ">
            <p>Neogen vehicle named Neo Ionic EV 2020 NYC, along with its Vehicle Identification
              Number and Vehicle Registration Number fields</p>
            <p>To view this data:</p>
            <ul>
              <li>
                <p>From the App Launcher, search, and select <strong>Vehicles</strong>.</p>
              </li>

              <li>
                <p>Click a record to view its details.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e243 ">Vehicle Definition</td>

          <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e246 ">1</td>

          <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e249 ">
            <p>Vehicle Definition named Neo City 2020 ZXi, with associated fields, such as Product
              ID, Vehicle Classification, Model Code, and Body Type</p>
            <p>To view this data:</p>
            <ul>
              <li>
                <p>From the App Launcher, search, and select <strong>Vehicle Definitions</strong>.</p>
              </li>

              <li>
                <p>Click a record to view its details.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e243 ">Operating Hours</td>

          <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e246 ">4</td>

          <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e249 ">
            <p>Operating Hours, such as North America or Australia, with time zones, such as
              (GMT-05:00) Central Daylight Time (America/Chicago), or (GMT+11:00) for creating
              service appointments </p>
            <p>To view this data:</p>
            <ul>
              <li>
                <p>From the App Launcher, search, and select <strong>Operating Hours</strong>.</p>
              </li>

              <li>
                <p>Click a record to view its details.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e243 ">Service Territory </td>

          <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e246 ">3</td>

          <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e249 ">
            <p>Service Territories for dealerships, such as Dream Dealers, Neo Gen Auto Dealers,
              and Fremont Auto Dealers, along with their geographical information for creating
              service appointments</p>
            <p>To view this data:</p>
            <ul>
              <li>
                <p>From the App Launcher, search, and select <strong>Service Territories</strong>.</p>
              </li>

              <li>
                <p>Click a record to view its details.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e243 ">Service Territory Work Type</td>

          <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e246 ">9</td>

          <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e249 ">
            <p>Service Territory Work Types for the service territories along with their service
              territory ID and work type ID for creating service appointments </p>
            <p>To view this data:</p>
            <ul>
              <li>
                <p>From the App Launcher, search, and select <strong>Service Territory Work
                    Types</strong>.</p>
              </li>

              <li>
                <p>Click a record to view its details.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e243 ">Service Resource Skills</td>

          <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e246 ">3</td>

          <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e249 ">
            <p>Service Resource Skills, such as Accessories Specialist, Driving, and Periodic
              Maintenance for creating service appointments </p>
            <p>To view this data:</p>
            <ul>
              <li>
                <p>From the App Launcher, search, and select <strong>Service Resource Skills</strong>.</p>
              </li>

              <li>
                <p>Click a record to view its details.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e243 ">Timeslot</td>

          <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e246 ">28</td>

          <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e249 ">
            <p>Timeslots with day of the week, start time, end time, type, and operating hours ID
              for creating service appointments </p>
            <p>To view this data:</p>
            <ul>
              <li>
                <p>From the App Launcher, search, and select <strong>Timeslots</strong>.</p>
              </li>

              <li>
                <p>Click a record to view its details.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e243 ">Work Type</td>

          <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e246 ">3</td>

          <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e249 ">
            <p>Work Types, such as Maintenance, Full Vehicle Checkup, and Wheels &amp; Tyres, for
              creating service appointments </p>
            <p>To view this data:</p>
            <ul>
              <li>
                <p>From the App Launcher, search, and select <strong>Work Types</strong>.</p>
              </li>

              <li>
                <p>Click a record to view its details.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e243 ">Work Type Group</td>

          <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e246 ">4</td>

          <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e249 ">
            <p>Work Type Groups, such as Vehicle Service, Periodic Maintenance, Accessories
              Fitment, and Vehicle Test Drive, along with their categories, such as Vehicle
              Service or Test Drive for creating service appointments </p>
            <p>To view this data:</p>
            <ul>
              <li>
                <p>From the App Launcher, search, and select <strong>Work Type Groups</strong>.</p>
              </li>

              <li>
                <p>Click a record to view its details.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e243 ">Work Type Group Member</td>

          <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e246 ">3</td>

          <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d67224e249 ">
            <p>Work Type Group Member records for the Work Type Groups and Work Types for creating
              service appointments </p>
            <p>To view this data:</p>
            <ul>
              <li>
                <p>From the App Launcher, search, and select <strong>Work Type Group Members</strong>.</p>
              </li>

              <li>
                <p>Click a record to view its details.</p>
              </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>