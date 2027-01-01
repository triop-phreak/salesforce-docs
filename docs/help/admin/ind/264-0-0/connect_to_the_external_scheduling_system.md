---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6df7938598477e21665494cb310b0b35f3672acf6744c81bc51055d2f2a1fe18
title: Connect to the External Scheduling System
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/connect_to_the_external_scheduling_system.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.connect_to_the_external_scheduling_system.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7def0e4f81220d7a4e0c45aac4955776874462d95f7350371af95e9a63a25875
description: Specify the REST endpoints that connect Health Cloud to the external scheduling system.
products:
  - Health
release: "264"
---
# Connect to the External Scheduling System

Specify the REST endpoints that connect Health Cloud to the external scheduling system.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51981e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51981e66 ">To use Health Cloud</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51981e66 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Intelligent Appointment Management URL Configuration, and then select **Intelligent Appointment Management URL Configuration**.
2. Click **New Intelligent Appointment Management URL Configuration**.
3. Enter a Label for the configuration. The Name is autofilled based on the Label.
4. Look up and select the **Intelligent Appointment Management Configuration** that you set up.
5. Select the Endpoint Name from the picklist, for example **Find Slots**.
6. Enter the URL Path for the selected REST endpoint, and save the configuration.
    
    For example, a URL Path that references the HAPI FHIR open-source system is /Slot/\_search.
7. Repeat these steps to create an Intelligent Appointment Management URL Configuration for each REST endpoint: Cancel Appointment, Create Appointment, and Get Slot Status.

#### See Also

- [_Health Cloud Developer Guide_: Operations](https://developer.salesforce.com/docs/atlas.en-us.250.0.health_cloud_object_reference.meta/health_cloud_object_reference/healthcare_appointment_booking_operations.htm)