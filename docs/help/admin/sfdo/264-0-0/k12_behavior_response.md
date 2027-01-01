---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c0141108133a68d790b00fb896163b34ec18787a45bfddff99d5965df7bb1c1
title: Behavior Response
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/k12_behavior_response.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.k12_behavior_response.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4e5227cbe805d0f28f77fe86ceb94e467ac80a06018ee0d4bb8fc0c7195d69a
description: Behavior Response helps you track corrective actions and other responses to behavior events.
products:
  - Education
release: "264"
---
# Behavior Response

Behavior Response helps you track corrective actions and other responses to behavior events.

- **[Sample Uses for Behavior Response](https://help.salesforce.com/s/articleView?id=sfdo.k12_behavior_response.htm&release=264.0.0&type=5)**  
    Tracking responses to specific Behavior Involvements, and their statuses, helps ensure that reported behavior events are addressed.
- **[Configure Behavior Response](https://help.salesforce.com/s/articleView?id=sfdo.k12_behavior_response.htm&release=264.0.0&type=5)**  
    Consider these updates, depending on which version of K-12 Architecture Kit you originally installed.
- **[Create a Behavior Response Record](https://help.salesforce.com/s/articleView?id=sfdo.k12_behavior_response.htm&release=264.0.0&type=5)**  
    Create a behavior response record from a behavior involvement record.

## Sample Uses for Behavior Response

Tracking responses to specific Behavior Involvements, and their statuses, helps ensure that reported behavior events are addressed.

- University—Track the referral of an incident involving a student to authorities for a state offense, like a car accident on campus.
- K-12—Track the probation period for a student whose action, for example bullying, goes against the school’s code of conduct.
- Any educational institution—Track the number of a certain type of response (for example, expulsions or probations) or the number of responses that are in progress or have been completed.

## Configure Behavior Response

Consider these updates, depending on which version of K-12 Architecture Kit you originally installed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18681e128">If Installed Before Version</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18681e131">Configuration Task</th>
            </tr>
          </thead>
          <tbody>

            <tr class="">
              <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e128 "> 1.12</td>

              <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e131 ">Add these picklist values to the Type field on Behavior Response: Detention, Expulsion with Services, In-School Suspension, Out-of-School Suspension, Removal from Classroom.</td>

            </tr>
            <tr class="">
              <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e128 "> 1.14</td>

              <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e131 ">
                <p style="margin-bottom:0;"><strong>Page layouts:</strong> Create a K12 Kit Positive Behavior Response Layout by cloning the existing K12 Kit Behavior Response Layout. The sections and fields used are the same. Assign the new layout to the appropriate user profiles, for example, System Administrator.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e128 ">
              </td>

              <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e131 ">
                <p><strong>Record Types:</strong></p>
                <ol>
                  <li>
                    <p>Create record types for Positive Behavior Response and Incident Response.</p>
                  </li>
                  <li>
                    <p>Assign the K12 Kit Positive Behavior Response Layout to the Positive Behavior Response record type.</p>
                  </li>
                  <li>
                    <p>Assign the K12 Kit Behavior Response Layout to the Incident Response record type.</p>
                  </li>
                </ol>
                <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleview?id=sfdo.k12_migrate_data_to_record_types.htm" target="_blank">Migrate Behavior Involvement and Behavior Response Data to Use Record Types</a>.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e128 ">
              </td>

              <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e131 ">
                <p><strong>Picklist Values:</strong> Create new picklist values and add them to the Type field for the Positive Behavior Response record type.</p>
                <ol>
                  <li>
                    <p>From&nbsp;Setup, click the Object Manager tab.</p>
                  </li>
                  <li>
                    <p>In the list of objects, click <strong class="uicontrol">Behavior Response</strong>.</p>
                  </li>
                  <li>
                    <p>Click&nbsp;<strong class="uicontrol">Fields &amp; Relationships</strong>.</p>
                  </li>
                  <li>
                    <p>Click&nbsp;<strong class="uicontrol">Type</strong>.</p>
                  </li>
                  <li>
                    <p>In Values, click&nbsp;<strong class="uicontrol">New</strong>.</p>
                  </li>
                  <li>
                    <p>Type the following picklist values, each on their own line:&nbsp;<kbd>Award</kbd> and <kbd>Verbal Recognition</kbd>.</p>
                  </li>
                  <li>
                    <p>Select&nbsp;<strong class="uicontrol">Positive Behavior Response</strong>.&nbsp;</p>
                  </li>
                  <li>
                    <p>Click&nbsp;<strong class="uicontrol">Save</strong>.</p>
                  </li>
                </ol>
                <p>Create new picklist values and add them to the Type field for the Incident Response record type.</p>
                <ol>
                  <li>
                    <p>From&nbsp;Setup, click the Object Manager tab.</p>
                  </li>
                  <li>
                    <p>In the list of objects, click <strong class="uicontrol">Behavior Response</strong>.</p>
                  </li>
                  <li>
                    <p>Click&nbsp;<strong class="uicontrol">Fields &amp; Relationships</strong>.</p>
                  </li>
                  <li>
                    <p>Click&nbsp;<strong class="uicontrol">Type</strong>.</p>
                  </li>
                  <li>
                    <p>In Values, click&nbsp;<strong class="uicontrol">New</strong>.</p>
                  </li>
                  <li>
                    <p>Type the names of fields used by your school, each on their own line. For example, <kbd>Detention</kbd> or <kbd>Expulsion with Services</kbd>. </p>
                  </li>
                  <li>
                    <p>Select&nbsp;<strong class="uicontrol">Incident Response</strong>.&nbsp;</p>
                  </li>
                  <li>
                    <p>Click&nbsp;<strong class="uicontrol">Save</strong>.</p>
                  </li>
                </ol>
              </td>

            </tr>
            <tr class="">
              <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e128 ">
              </td>

              <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e131 ">
                <p>
                  <strong>Compact Layouts:</strong>
                </p>
                <ol>
                  <li>
                    <p>Create a K12 Positive Behavior Response Compact Layout and add the Contact, Record Type, Type, and Status fields.</p>
                  </li>

                  <li>
                    <p>Add the Record Type field to the K12 Behavior Response Compact Layout.</p>
                  </li>

                </ol>
              </td>

            </tr>
            <tr class="">
              <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e128 ">
              </td>

              <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e131 "><strong>Search Layouts:</strong> Add the Record Type column to the Default Layout.</td>

            </tr>
            <tr class="">
              <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e128 ">
              </td>

              <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d18681e131 ">
                <p><strong>List Views:</strong> Create an All Positive Behavior Responses list view. </p>
                <ul>
                  <li>
                    <p>Sharing Settings: All users can see this list view </p>
                  </li>
                  <li>
                    <p>Matching these filters: Record Type equals Positive Behavior Response </p>
                  </li>
                  <li>
                    <p>Select Fields to Display: Behavior Response Name, Contact, Type, Description, Behavior Involvement, Start Date, End Date, Status</p>
                  </li>
                  <li>
                    <p>Filter by Owner: All behavior responses</p>
                  </li>
                </ul>
                <p>Create an All Incident Responses list view.</p>
                <ul>
                  <li>
                    <p>Sharing Settings: All users can see this list view</p>
                  </li>
                  <li>
                    <p>Filter by Owner: All incident responses </p>
                  </li>
                  <li>
                    <p>Matching these filters: Record Type equals Incident Response </p>
                  </li>
                  <li>
                    <p>Select Fields to Display: Behavior Response Name, Contact, Type, Description, Behavior Involvement, Start Date, End Date, Status</p>
                  </li>
                </ul>
              </td>

            </tr>
          </tbody>
        </table>

## Create a Behavior Response Record

Create a behavior response record from a behavior involvement record.

Before you create a Behavior Response record, create a Behavior Involvement record.

1. From the Behavior Involvement record for the behavior event, click **New** in the Behavior Response related list.
2. Enter the Type of response that resulted from the event. Don’t change the Behavior Involvement ID.
3. Fill in optional fields as needed.
4. Click **Save**.

### See Also

[Behavior Involvement](https://help.salesforce.com/s/articleview?id=sfdo.k12_behavior_involvement.htm)