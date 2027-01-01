---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e908ccffd5ba1dad22e21e0c639cd4c0e7cb461a6b212d6f4e813f89424b4cd
title: Features, Predefined Components, and Sample Data of Remote Actions for Vehicles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_remote_actions_vehicle_sf_go_solution_predefined_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_remote_actions_vehicle_sf_go_solution_predefined_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7cbb0e89ef12397e80153848c5f05df9f98c864f71d31b8b8f16bd3bc50096fa
description: Remote Actions for Vehicles is a comprehensive toolkit designed to accelerate your feature deployment. It combines standard Automotive features with sample data to get your solution up and running in minutes.
products:
  - Automotive
release: "264"
---
# Features, Predefined Components, and Sample Data of Remote Actions for Vehicles

Remote Actions for Vehicles is a comprehensive toolkit designed to accelerate your feature deployment. It combines standard Automotive features with sample data to get your solution up and running in minutes.

Remote Actions for Vehicles includes these features for comprehensive Connected Vehicles services management. These feature prefs are turned on automatically when you install Remote Actions for Vehicles.

- Automotive
- Actionable Event Orchestration
- Vehicle Connected Services
- Vehicle Console
- Telemetry Definition and Action Management

These permission set licenses are part of the solution bundle.

- Automotive Foundation User
- Vehicle Connected Services
- Context Service Admin
- Context Service Runtime
- Industries Service Excellence
- Omni Studio Admin
- Telemetry Definition Action Management Designer
- Product Catalog Management Administrator
- Unified Catalog Admin

This solution installs the following required metadata for the Heating, Ventilation, and Air Conditioning (HVAC) System and the Remote Vehicle Notifications for Drivers features:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28337e97">Feature Bundle</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28337e100">Artefact Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28337e103">Artefact Name</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Feature Bundle" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d28337e97 ">HVAC</td>

          <td data-label="Artefact Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e100 ">Telemetry Definition</td>

          <td data-label="Artefact Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e103 ">HVACTelemetryDefinitionVehicle</td>

        </tr>
        <tr class="">
          <td data-label="Artefact Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e100 ">Telemetry Definition Version</td>

          <td data-label="Artefact Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e103 ">HVACTelemetryDefinitionVehicle</td>

        </tr>
        <tr class="">
          <td data-label="Artefact Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e100 ">Telemetry Action Definition Step</td>

          <td data-label="Artefact Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e103 ">
            <ul>
              <li>
                <p>HVACTelemetryActionDefinitionVehicle_VehicleHVACretrieve</p>
              </li>

              <li>
                <p>HVACTelemetryActionDefinitionVehicle_VehicleHVACsubmit</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Artefact Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e100 ">Telemetry Action Definition</td>

          <td data-label="Artefact Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e103 ">HVACTelemetryActionDefinitionVehicle</td>

        </tr>
        <tr class="">
          <td data-label="Artefact Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e100 ">Telemetry Action Definition Step Attribute</td>

          <td data-label="Artefact Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e103 ">
            <ul>
              <li>
                <p>HVACTelemetryActionDefinitionVehicle_VehicleHVACretrieve_AmbientAirTemperature</p>
              </li>

              <li>
                <p>HVACTelemetryActionDefinitionVehicle_VehicleHVACretrieve_IsAirConditioningActive</p>
              </li>

              <li>
                <p>HVACTelemetryActionDefinitionVehicle_VehicleHVACretrieve_IsAutoPowerOptimize</p>
              </li>

              <li>
                <p>HVACTelemetryActionDefinitionVehicle_VehicleHVACretrieve_IsFrontDefrosterActive</p>
              </li>

              <li>
                <p>HVACTelemetryActionDefinitionVehicle_VehicleHVACretrieve_IsRearDefrosterActive</p>
              </li>

              <li>
                <p>HVACTelemetryActionDefinitionVehicle_VehicleHVACretrieve_IsRecirculationActive</p>
              </li>

              <li>
                <p>HVACTelemetryActionDefinitionVehicle_VehicleHVACretrieve_PowerOptimizeLevel</p>
              </li>

              <li>
                <p>HVACTelemetryActionDefinitionVehicle_VehicleHVACsubmit_AmbientAirTemperature</p>
              </li>

              <li>
                <p>HVACTelemetryActionDefinitionVehicle_VehicleHVACsubmit_IsAirConditioningActive</p>
              </li>

              <li>
                <p>HVACTelemetryActionDefinitionVehicle_VehicleHVACsubmit_IsAutoPowerOptimize</p>
              </li>

              <li>
                <p>HVACTelemetryActionDefinitionVehicle_VehicleHVACsubmit_IsFrontDefrosterActive</p>
              </li>

              <li>
                <p>HVACTelemetryActionDefinitionVehicle_VehicleHVACsubmit_IsRearDefrosterActive</p>
              </li>

              <li>
                <p>HVACTelemetryActionDefinitionVehicle_VehicleHVACsubmit_IsRecirculationActive</p>
              </li>

              <li>
                <p>HVACTelemetryActionDefinitionVehicle_VehicleHVACsubmit_PowerOptimizeLevel</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature Bundle" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d28337e97 ">Remote Vehicle Notifications for Drivers</td>

          <td data-label="Artefact Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e100 ">Telemetry Definition</td>

          <td data-label="Artefact Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e103 ">SendNotificationTelemetryDefinition</td>

        </tr>
        <tr class="">
          <td data-label="Artefact Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e100 ">Telemetry Definition Version</td>

          <td data-label="Artefact Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e103 ">SendNotificationTelemetryDefinition</td>

        </tr>
        <tr class="">
          <td data-label="Artefact Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e100 ">Telemetry Action Definition Step</td>

          <td data-label="Artefact Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e103 ">SendNotificationTelemetryActionDefinition_DoorNotification</td>

        </tr>
        <tr class="">
          <td data-label="Artefact Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e100 ">Telemetry Action Definition</td>

          <td data-label="Artefact Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e103 ">SendNotificationTelemetryActionDefinition</td>

        </tr>
        <tr class="">
          <td data-label="Artefact Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e100 ">Telemetry Action Definition Step Attribute</td>

          <td data-label="Artefact Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e103 ">
            <ul>
              <li>
                <p>SendNotificationTelemetryActionDefinition_DoorNotification_Message</p>
              </li>

              <li>
                <p>SendNotificationTelemetryActionDefinition_DoorNotification_ObjectName</p>
              </li>

              <li>
                <p>SendNotificationTelemetryActionDefinition_DoorNotification_RecordId</p>
              </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

This solution includes validation and deployment of sample data to set up the prerequisites for the remote action templates seamlessly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28337e352">Category</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28337e355">Record Count</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28337e358">Key Sample Data Details</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e352 ">Account</td>

          <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e355 ">3</td>

          <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e358 ">
            <p>Automotive dealership accounts, such as Fremont Auto and Neo Gen Auto. </p>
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
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e352 ">Asset</td>

          <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e355 ">3</td>

          <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e358 ">
            <p>Neogen cars such as Neo Ionic EV 2025 NJ and Neo Ionic CXi 2024 NJ</p>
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
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e352 ">Product</td>

          <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e355 ">3</td>

          <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e358 ">
            <p>Neogen assets, such as Neo Ionic CXi EV 2024 and Neo Ionic CXi 2024</p>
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
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e352 ">Vehicle</td>

          <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e355 ">3</td>

          <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e358 ">
            <p>Neogen vehicles with names, such as Neo Ionic CXi 2024 NYC and Neo Ionic EV 2025
              NYC, along with their Vehicle Identification Number and Vehicle Registration Number
              fields</p>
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
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e352 ">Vehicle Definition</td>

          <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e355 ">3</td>

          <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d28337e358 ">
            <p>Vehicle Definitions with names, such as Neo City 2025 ZXi and Neo Ionic CXi EV CD4
              2024, with associated fields, such as Product ID, Vehicle Classification, Model
              Code, and Body Type</p>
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
      </tbody>
    </table>