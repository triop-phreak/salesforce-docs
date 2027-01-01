---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1cb7d0a1c2cf2c0c00ee974139fc7b2989a30896b87ef6ac03fc757e196ced8
title: Provide Appointment Statuses and Status Categories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/configure_appointment_status_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.configure_appointment_status_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fb0fbc5a8421fc48e23f40b53395d260fee5f5ed43845d7f927d12d1894c1e9
description: Enable users to track the status of their appointments with customized statuses and status categories. You can add status values that are meaningful to your organization in the Status Values Picklist. Map the picklist vales to status categories to help users manage their appointments better.
products:
  - Health
release: "264"
---
# Provide Appointment Statuses and Status Categories

Enable users to track the status of their appointments with customized statuses and status categories. You can add status values that are meaningful to your organization in the Status Values Picklist. Map the picklist vales to status categories to help users manage their appointments better.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d251088e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d251088e66 ">To use Health Cloud</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d251088e66 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note In the Service Appointment object, ensure that the field-level security of the Source System Identifier, Status Reason, Source System, and Parent Record Type fields is set to visible for all profiles.

Statuses are grouped into four categories: Scheduled, Cannot Complete, Canceled, and Completed. Each status must map to one of the predefined status categories. If the status categories make sense to your users, you can reuse the status categories as statuses.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Status Picklist Values and Their
     Definitions">
        <caption>Status Picklist Values and Their
          Definitions</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251088e109">Status Picklist Values</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d251088e112">Meaning</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Status Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d251088e109 ">Scheduled</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d251088e112 ">The appointment slot is confirmed.</td>

          </tr>
          <tr class="">
            <td data-label="Status Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d251088e109 ">Dispatched</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d251088e112 ">This value isn’t relevant for Intelligent Appointment Management.</td>

          </tr>
          <tr class="">
            <td data-label="Status Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d251088e109 ">In Progress</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d251088e112 ">This value isn’t relevant for Intelligent Appointment Management.</td>

          </tr>
          <tr class="">
            <td data-label="Status Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d251088e109 ">Cannot Complete</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d251088e112 ">The slot is no longer available.</td>

          </tr>
          <tr class="">
            <td data-label="Status Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d251088e109 ">Completed</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d251088e112 ">The appointment is completed.</td>

          </tr>
          <tr class="">
            <td data-label="Status Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d251088e109 ">Canceled</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d251088e112 ">
              <p>The provider or the patient has canceled the appointment.</p>
              <p style="margin-bottom:0;">This field is required.
                The user can cancel an appointment only if status value is configured for the Canceled
                category.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Status Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d251088e109 ">Not Started</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d251088e112 ">This value isn’t relevant for Intelligent Appointment Management.</td>

          </tr>
          <tr class="">
            <td data-label="Status Picklist Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d251088e109 ">None</td>

            <td data-label="Meaning" class="slds-cell-wrap" style="vertical-align:top;" headers="d251088e112 ">This value isn’t relevant for Intelligent Appointment Management.</td>

          </tr>
        </tbody>
      </table>

You can have multiple values for a category, but multiple categories can’t map to the same status value.

1. From Setup, click the Object Manager tab.
2. Click **Service Appointment**, then click **Fields & Relationships**.
3. Click **Status**.
4. In the Status Picklist Values section, select **New**, to create an appointment status value.
    1. Enter a value for Label. For example, Delayed.
    2. Enter the same value for API Name.
    3. Select a status category.
    4. Save your changes.
    5. Repeat these steps for each status your users need.