---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a77ef81fae8a2331c093d819915f660817845286de30955e96b4483a959fef4
title: Create Survey Data Maps to Create or Update Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_create_data_map.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_create_data_map.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 094da5c3f9031b0b8973d97931bef29d54099848adc63a7d3ec044190c2e00d6
description: Incorporate feedback into your Salesforce org by creating data maps that automatically create or update case or other records based on a participant's responses.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Create Survey Data Maps to Create or Update Records

Incorporate feedback into your Salesforce org by creating data maps that automatically create or update case or other records based on a participant's responses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6953e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e73 ">To create or update data maps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e73 ">
              <ul>
                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Create and send survey permissions</a>
                </li>

                <li>Read and Create permission for the objects whose records the data map creates or
                  updates</li>

                <li>Read and Create permission for fields that the data map creates or updates</li>

                <li>Read permission for records with mapped ID</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e73 ">To view data maps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e73 ">Read permission for the Survey object</td>

          </tr>
        </tbody>
      </table>

1. In the Survey Builder, click **Advanced Settings**, and then select **Survey Data Mapping**.
2. Click **Add Data Map**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note You can create up to 50 data maps for a survey.
3. Name the mapping.
4. Select whether to create or update records.
5. From the Target Object dropdown, select the object whose records you want to create or update.
    - You can create records for any object in your Salesforce org.
    - You can update records of objects that are associated with the survey invitation records and survey response records of any object that Survey Subjects supports.
6. Define the target object's fields and values.
    1. Select a Field.
    2. If the Information Type is String, Picklist, Boolean, Currency, Date, or DateTime, define a constant Value.
    3. If the Information Type is Response to Question, select a question whose response is populated. If the participant doesn't respond to a question, the field mapped to the question remains blank. You can only map question types that are supported for each field type.
        
         
        | Field Type | Supported Question Types |
        | --- | --- |
        | Address | Short Text and Long Text |
        | Currency | Scoring, Net Promoter Score, Slider, Rating, Short Text, and Long Text |
        | Date | Date |
        | DateTime | Date |
        | Double | Scoring, Net Promoter Score, Slider, Rating, Short Text, and Long Text |
        | Email | Short Text and Long Text |
        | ID | Short Text and Long Text |
        | Int | Scoring, Net Promoter Score, Slider, Rating, Short Text, and Long Text |
        | Long | Scoring, Net Promoter Score, Slider, Rating, Short Text, and Long Text |
        | MultiSelectPicklist | Picklist and Single Selection |
        | Percent | Scoring, Net Promoter Score, Slider, Rating, Short Text, and Long Text |
        | Phone | Short Text and Long Text |
        | Picklist | Picklist and Single Selection |
        | String | Scoring, Net Promoter Score, Slider, Rating, Short Text, Long Text, Picklist, and Single Selection |
        | URL | Short Text and Long Text |
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
        
        Note You can't map responses to multiple selection questions and ranking questions.
    4. If the Information Type is Associated Record ID, select the ID of the record that is associated with the survey invitation. If multiple records are associated with a survey invitation, the ID of the latest association is populated.
    5. If the Information Type is Associated Record, select a field value from the associated record configured as merge field.
    6. If the Information Type is Invitation Field, select a field value from the invitation record.
    7. If the Information Type is Participant Record, select a field value from the participant record configured as merge field. You can only map merge field values of associated records and participant records that are supported for each field type. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:31.948881789137378%">
                  <col style="width:36.10223642172524%">
                  <col style="width:31.948881789137378%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6953e274">Field Type</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6953e276">Associated Record - Supported Merge Fields Value Type</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6953e278">Participant Record - Supported Merge Fields Value Type</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e274 ">Address</td>
                    <td data-label="Associated Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e276 ">
                      <ul>
                        <li>Address</li>
                        <li>String</li>
                        <li>Text area</li>
                        <li>Int</li>
                        <li>Long</li>
                        <li>Reference</li>
                      </ul>
                    </td>
                    <td data-label="Participant Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e278 ">
                      <ul>
                        <li>Address</li>
                        <li>String</li>
                        <li>Text area</li>
                        <li>Int</li>
                        <li>Long</li>
                        <li>Reference</li>
                      </ul>
                    </td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e274 ">Boolean</td>
                    <td data-label="Associated Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e276 ">Boolean</td>
                    <td data-label="Participant Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e278 ">Boolean</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e274 ">Currency</td>
                    <td data-label="Associated Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e276 ">
                      <ul>
                        <li>Currency</li>
                        <li>Int</li>
                        <li>Double</li>
                      </ul>
                    </td>
                    <td data-label="Participant Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e278 ">
                      <ul>
                        <li>Currency</li>
                        <li>Int</li>
                        <li>Double</li>
                      </ul>
                    </td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e274 ">Date</td>
                    <td data-label="Associated Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e276 ">Date</td>
                    <td data-label="Participant Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e278 ">Date</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e274 ">DateTime</td>
                    <td data-label="Associated Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e276 ">Date time</td>
                    <td data-label="Participant Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e278 ">Date time</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e274 ">Double</td>
                    <td data-label="Associated Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e276 ">Double</td>
                    <td data-label="Participant Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e278 ">Double</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e274 ">Email</td>
                    <td data-label="Associated Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e276 ">Email</td>
                    <td data-label="Participant Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e278 ">Email</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e274 ">ID</td>
                    <td data-label="Associated Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e276 ">
                      <ul>
                        <li>String</li>
                        <li>ID</li>
                      </ul>
                    </td>
                    <td data-label="Participant Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e278 ">
                      <ul>
                        <li>String</li>
                        <li>ID</li>
                      </ul>
                    </td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e274 ">Int</td>
                    <td data-label="Associated Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e276 ">Int</td>
                    <td data-label="Participant Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e278 ">Int</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e274 ">Long</td>
                    <td data-label="Associated Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e276 ">
                      <ul>
                        <li>Long</li>
                        <li>Int</li>
                      </ul>
                    </td>
                    <td data-label="Participant Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e278 ">
                      <ul>
                        <li>Long</li>
                        <li>Int</li>
                      </ul>
                    </td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e274 ">MultiSelectPicklist</td>
                    <td data-label="Associated Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e276 ">None</td>
                    <td data-label="Participant Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e278 ">None</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e274 ">Percent</td>
                    <td data-label="Associated Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e276 ">Percent</td>
                    <td data-label="Participant Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e278 ">Percent</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e274 ">Phone</td>
                    <td data-label="Associated Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e276 ">
                      <ul>
                        <li>String</li>
                        <li>Int</li>
                        <li>Long</li>
                        <li>Phone</li>
                      </ul>
                    </td>
                    <td data-label="Participant Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e278 ">
                      <ul>
                        <li>String</li>
                        <li>Int</li>
                        <li>Long</li>
                        <li>Phone</li>
                      </ul>
                    </td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e274 ">Picklist</td>
                    <td data-label="Associated Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e276 ">None</td>
                    <td data-label="Participant Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e278 ">None</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e274 ">String</td>
                    <td data-label="Associated Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e276 ">All</td>
                    <td data-label="Participant Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e278 ">All</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e274 ">Text Area</td>
                    <td data-label="Associated Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e276 ">All</td>
                    <td data-label="Participant Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e278 ">All</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e274 ">Time</td>
                    <td data-label="Associated Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e276 ">None</td>
                    <td data-label="Participant Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e278 ">None</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e274 ">URL</td>
                    <td data-label="Associated Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e276 ">
                      <ul>
                        <li>URL</li>
                        <li>String</li>
                        <li>Int</li>
                        <li>Long</li>
                      </ul>
                    </td>
                    <td data-label="Participant Record - Supported Merge Fields Value Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e278 ">
                      <ul>
                        <li>URL</li>
                        <li>String</li>
                        <li>Int</li>
                        <li>Long</li>
                      </ul>
                    </td>
                  </tr>
                </tbody>
              </table>
    8. If the Information Type is Custom Variable, select a predefined value. You can only map merge field values of custom variables that are supported for each field type.
        
         
        | Field Type | Supports Custom Variables? |
        | --- | --- |
        | Address | Yes |
        | Boolean | No |
        | Currency | No |
        | Date | No |
        | DateTime | No |
        | Double | No |
        | Email | No |
        | ID | Yes |
        | Int | No |
        | Long | No |
        | Multipicklist | No |
        | Percent | No |
        | Phone | Yes |
        | Picklist | No |
        | String | Yes |
        | Text Area | Yes |
        | Time | No |
        | URL | Yes |
    9. If the Information Type is Org Variable, select predefined values about your company. You can only map merge field values of org variables that are supported for each field type. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:46.948356807511736%">
                  <col style="width:53.051643192488264%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6953e604">Field Types</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6953e606">Supported Organization Variables</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e604 ">Address</td>
                    <td data-label="Supported Organization Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e606 ">All</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e604 ">Boolean</td>
                    <td data-label="Supported Organization Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e606 ">None</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e604 ">Currency</td>
                    <td data-label="Supported Organization Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e606 ">None</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e604 ">Date</td>
                    <td data-label="Supported Organization Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e606 ">None</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e604 ">DateTime</td>
                    <td data-label="Supported Organization Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e606 ">None</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e604 ">Double</td>
                    <td data-label="Supported Organization Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e606 ">
                      <ul>
                        <li>Latitude</li>
                        <li>Longitude</li>
                      </ul>
                    </td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e604 ">Email</td>
                    <td data-label="Supported Organization Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e606 ">None</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e604 ">ID</td>
                    <td data-label="Supported Organization Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e606 ">None</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e604 ">Int</td>
                    <td data-label="Supported Organization Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e606 ">
                      <ul>
                        <li>Latitude</li>
                        <li>Longitude</li>
                      </ul>
                    </td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e604 ">Long</td>
                    <td data-label="Supported Organization Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e606 ">
                      <ul>
                        <li>Latitude</li>
                        <li>Longitude</li>
                      </ul>
                    </td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e604 ">Multipicklist</td>
                    <td data-label="Supported Organization Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e606 ">None</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e604 ">Percent</td>
                    <td data-label="Supported Organization Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e606 ">
                      <ul>
                        <li>Latitude</li>
                        <li>Longitude</li>
                      </ul>
                    </td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e604 ">Phone</td>
                    <td data-label="Supported Organization Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e606 ">All</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e604 ">Picklist</td>
                    <td data-label="Supported Organization Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e606 ">None</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e604 ">String</td>
                    <td data-label="Supported Organization Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e606 ">All</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e604 ">Text Area</td>
                    <td data-label="Supported Organization Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e606 ">All</td>
                  </tr>
                  <tr class="">
                    <td data-label="Field Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e604 ">Time</td>
                    <td data-label="Supported Organization Variables" class="slds-cell-wrap" style="vertical-align:top;" headers="d6953e606 ">None</td>
                  </tr>
                </tbody>
              </table>
    10. If the Information Type is Last Modified Timestamp, select the latest data map execution timestamp that you want to add to a record.
    11. If the Information Type is Existing Map, map the ID of the record created or updated by the previous map. You can map an existing map only when your data map is used to create records.
7. To add another mapping row, click **Add Row**.
8. Select the Condition Type.
    1. To always create or update records from responses, select **Every time**.
    2. To define rules that determine when to create or update records, select **Based on conditions**, and then define the conditions.
        - Select whether to create or update records for all or any conditions that you define.
        - Select a Logic Type.
            - Response to Question—Defines the condition based on responses to questions in the survey.
            - Response Field—Defines the condition based on the value of the selected field in the Survey Response object.
            - Invitation Field—Defines the condition based on the value of the selected field in the Survey Invitation object.
            - Associated Record—Defines the condition based on the value of the associated object merge field.
            - Participant Record—Defines the condition based on the value of the participant object merge field.
            - Custom Variable—Defines the condition based on the value of the custom variable merge field.
            - Org Variable—Defines the condition based on the value of the org variable merge field.
        - Select an Operator.
        - Select a response or enter a value that validates the condition.
            
            ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
            
            Note The values of merge fields show as API names. For example, the value of an owner name field appears as OwnerId.
        - To define another condition, click **Add Condition**.
9. Save the mapping and the survey.

![A data map that creates a case record when the response to the specified question is equal to or less than 3.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/sfm_data_maps.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_example.png)

Example Every year, a solar panel manufacturer shares a survey to gather customer satisfaction scores and to check if their solar panels require servicing.

- Score question: How likely are you to recommend our solar panels to your colleagues and friends?
- Follow-up long text question: Tell us the reasons for the Net Promoter Score (NPS).
- Single selection question: Does your solar panel require servicing?

The survey contains two data maps. One map creates a case record when a customer provides a score of 3 or less. The other map creates a task record when a customer indicates that their solar panel requires servicing. Here's how some of the fields are mapped in each data map.

- In the data map that creates the case records:
    - The Contact ID of the participants is mapped to the Contact ID of the case.
    - The Escalated field is mapped to True.
    - The Subject field is mapped to the constant value: Customer satisfaction score is less than 5.
    - The Description field is mapped to the response to the follow-up question asking about the reasons for the customer satisfaction score.
    - The Internal Comments field is mapped to the Survey Invitation ID.
- In the data map that creates the task records:
    - Related to ID field is mapped to the ID of the case created by the previous data map.
    - The Subject field is mapped to the constant value: Solar Panel requires servicing.
    - The Status field is mapped to Not Started.

- **[Timeline View for Survey Responses](https://help.salesforce.com/s/articleView?id=xcloud.concept_timeline.htm&release=264.0.0&type=5)**  
    Configure Timeline in a data map to get a comprehensive and chronological view of survey responses. For example, you can create timelines for the Contact object to monitor survey responses with a low net promoter score. You can enable Timeline for standard objects and custom objects.
- **[Alerts for Survey Responses](https://help.salesforce.com/s/articleView?id=xcloud.concept_record_alerts.htm&release=264.0.0&type=5)**  
    Use Record Alerts in a data map to monitor updates in records based on survey responses. For example, if a customer gives a low rating for a support agent, Record Alerts can be defined to notify the agent about the survey response immediately. You can see Record Alerts on the Alerts component in the service console.