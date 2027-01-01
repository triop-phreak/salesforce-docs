---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5241d51c11ce8d3e617e0cb2b4bc38729e30d0488e0eb1b8962e0e21bececb8d
title: Case
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/k12_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.k12_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 562b95fe71306f20e5b2297e3812579a1df9d6ff9762fcb8280839b52e040a27
description: Case represents a behavior event and can have related Behavior Involvement records.
products:
  - Education
release: "264"
---
# Case

Case represents a behavior event and can have related Behavior Involvement records.

- **[Sample Uses for Case](https://help.salesforce.com/s/articleView?id=sfdo.k12_case.htm&release=264.0.0&type=5)**  
    The Case object is used differently in EDA than it's used in standard Salesforce. It includes two fields that are unique to EDA that help you track behavior events. Category tracks the type of event, such as a code of conduct violation or other type of school violation. Location tracks where the event occurred, such as on campus or off campus.
- **[Configure Case](https://help.salesforce.com/s/articleView?id=sfdo.k12_case.htm&release=264.0.0&type=5)**  
    Keep the Case object up to date.
- **[Create a Case Record for a Behavior Event](https://help.salesforce.com/s/articleView?id=sfdo.k12_case.htm&release=264.0.0&type=5)**  
    Use these steps to create a case record for a behavior event in K-12 Architecture Kit.

## Sample Uses for Case

The Case object is used differently in EDA than it's used in standard Salesforce. It includes two fields that are unique to EDA that help you track behavior events. Category tracks the type of event, such as a code of conduct violation or other type of school violation. Location tracks where the event occurred, such as on campus or off campus.

Let’s look at some possible uses for the Case object.

- University—Track the theft of personal property from a dorm room.
- K-12—Track a bullying incident on a school bus.
- Any educational institution—Track a breach in code of conduct.

## Configure Case

Keep the Case object up to date.

### Keep Up with Case Updates

Consider these updates, depending on which version of

K-12 Architecture Kit

you originally installed:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20112e135">If Installed Before Version</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20112e138">Configuration Task</th>
              </tr>
            </thead>
            <tbody>


              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d20112e135 ">1.8</td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d20112e138 "> Update the global quick action for New Case and change the record type as
                  described in&nbsp;<a href="https://help.salesforce.com/articleview?id=actions_considerations.htm&amp;type=5" target="_blank">Quick Action Considerations</a>.</td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d20112e135 ">1.12</td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d20112e138 ">
                  <p>Add the following pick list values to the Location field on Case for the
                    Behavior Response record type: </p>
                  <p style="margin-bottom:0;">Administrative Offices Area, Athletic Field or
                    Playground, Auditorium, Bus Stop, Cafeteria Area, Classroom, Computer Lab, Hallway
                    or Stairs, Library/Media Center, Locker Room or Gym Areas, Online, Parking Lot,
                    Restroom, School Bus, Stadium, Unknown, Walking to or from School. See&nbsp;<a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_add_custom_picklist_values.htm" target="_blank">Add Custom Fields and Picklist Values</a>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d20112e135 ">1.14</td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d20112e138 "><strong>Page Layouts:</strong> Create a K12 Kit Positive Behavior Layout by cloning the
                  existing K12 Kit Incident Layout. The sections and fields used are the same.</td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d20112e135 ">&nbsp;</td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d20112e138 ">
                  <p><strong>Record Types:</strong></p>
                  <ol>
                    <li>Create a record type for Positive Behavior.</li>

                    <li>
                      <p>Assign the K12 Kit Positive Behavior Layout to the Positive Behavior record
                        type.</p>
                    </li>

                    <li>
                      <p>Assign the K12 Kit Incident Layout to the Incident record type.</p>
                    </li>

                  </ol>
                </td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d20112e135 ">&nbsp;</td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d20112e138 ">
                  <p><strong>Picklist Values:</strong> Create new picklist values and add them to a field used
                    by the new record type.</p>
                  <ol>
                    <li>
                      <p>From&nbsp;Setup, click the Object Manager tab.</p>
                    </li>

                    <li>
                      <p>In the list of objects, click <strong class="uicontrol">Case</strong>. </p>
                    </li>

                    <li>
                      <p>Click&nbsp;<strong class="uicontrol">Fields &amp; Relationships</strong>.</p>
                    </li>

                    <li>
                      <p>Click&nbsp;<strong class="uicontrol">Category</strong>.</p>
                    </li>

                    <li>
                      <p>In Values, click&nbsp;<strong class="uicontrol">New</strong>.</p>
                    </li>

                    <li>
                      <p>Type the following picklist values, each on their own line:
                        <kbd>Cooperation</kbd>, <kbd>Integrity</kbd>,
                        <kbd>Leadership</kbd>, <kbd>Respect</kbd>,
                        <kbd>Teamwork</kbd>, and <kbd>Other</kbd>.
                      </p>
                    </li>

                    <li>
                      <p>Select <strong class="uicontrol">Positive Behavior</strong>.</p>
                    </li>

                    <li>
                      <p>Click&nbsp;<strong class="uicontrol">Save</strong>.</p>
                    </li>

                  </ol>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> After adding new picklist values to the Category field for the Positive
                        Behavior record type, view the available values and remove any that are also
                        assigned to the Incident record type, for example, School Violation.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d20112e135 ">&nbsp;</td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d20112e138 ">
                  <p><strong>Compact Layouts:</strong></p>
                  <ol>
                    <li>
                      <p>Create a K12 Case Compact Layout and add the Category, Record Type, Priority,
                        and Status fields.</p>
                    </li>

                    <li>
                      <p>Assign the K12 Case Compact Layout to the Positive Behavior and Incident
                        record types.</p>
                    </li>

                  </ol>
                </td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d20112e135 ">&nbsp;</td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d20112e138 "><strong>Search Layouts:</strong> Edit Default Layout to include the Case Number, Case
                  Record Type, Contact Name, Category, Subject, Status, Priority, and Date Opened
                  fields, as needed.</td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d20112e135 ">&nbsp;</td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d20112e138 ">
                  <p><strong>List Views:</strong> Create an All Positive Behavior Cases list view.</p>
                  <ul>
                    <li>
                      <p>Sharing Settings: All users can see this list view</p>
                    </li>

                    <li>
                      <p>Filter by Owner: All cases </p>
                    </li>

                    <li>
                      <p>Matching these filters: Record Type equals Positive Behavior </p>
                    </li>

                    <li>
                      <p>Select Fields to Display: Case Number, Contact Name, Category, Subject,
                        Date/Time Opened</p>
                    </li>

                  </ul>
                  <p>Create an All Incident Cases list view.</p>
                  <ul>
                    <li>
                      <p>Sharing Settings: All users can see this list view</p>
                    </li>

                    <li>
                      <p>Filter by Owner: All cases</p>
                    </li>

                    <li>
                      <p>Matching these filters: Record Type equals Incident</p>
                    </li>

                    <li>
                      <p>Select Fields to Display: Case Number, Contact Name, Category, Subject,
                        Status, Priority, Date/Time Opened</p>
                    </li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## Create a Case Record for a Behavior Event

Use these steps to create a case record for a behavior event in K-12 Architecture Kit.

1. Click the **Cases** tab. If you don't see the Cases tab, from the App Launcher, find and select **Cases**, and click **New**.
2. Enter the Occurrence Date, Category, and Status for the behavior event. You don’t have to relate a Case with a particular Contact at this time. You’ll use Behavior Involvement records to relate people to the behavior event (Case) later.
3. Fill in optional fields as needed.
4. Click **Save**.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/images/icon_tip.png)

Tip As a next step, create Behavior Involvement records to track the individual people involved in this behavior event. See [Behavior Involvement](https://help.salesforce.com/s/articleview?id=sfdo.k12_behavior_involvement.htm).