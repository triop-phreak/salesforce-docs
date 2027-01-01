---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e2e31959e46ab5e348ea330ea99cc836948e8ec23ce1cc3131aa775ed6c7fdc
title: Customize the Timeline View (Managed Package Feature)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_config_timeline.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_config_timeline.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c88af69d09d4d91b636c69b06c2857a0db7eb6d72f571b9c5a885dd81d287d0
description: Add or remove healthcare events from the timeline view to give care coordinators and patients a chronological view of healthcare events. This topic applies to legacy Timeline, not Enhanced Timeline.
products:
  - Health
release: "264"
---
# Customize the Timeline View (Managed Package Feature)

Add or remove healthcare events from the timeline view to give care coordinators and patients a chronological view of healthcare events. This topic applies to legacy Timeline, not Enhanced Timeline.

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
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important Health Cloud has two options for tracking timeline events: Timeline and Enhanced Timeline. We recommend that you use Enhanced Timeline to take advantage of advanced configuration capabilities and responsive layout. Additionally, based on the access granted, your users can also create and edit events in a timeline. To learn more, see [Enhanced Timeline](https://help.salesforce.com/s/articleView?id=ind.hc_timeline.htm&release=264.0.0&type=5 "The Enhanced Timeline component shows key events relating to a person or a resource in one place, so your users can see information from a single source of truth.").

On the Timeline View Configurations tab, add events to the timeline by exposing fields on custom or standard objects. Then choose icons to represent the data on the timeline.

Use filters to narrow down which events appear on the timeline and then specify which timeline the configuration applies to. So you can show only tasks with medium to high priority instead of including tasks that are assigned lower priorities. Or include medications on the timeline in the Health Cloud console and exclude them from the timeline that the patient sees in the site.

You can target a timeline configuration record to appear only in the Health Cloud console, only in the Timeline for Health Cloud Empower, or in both. We’ve already added a filter on tasks that appears in both the console and the site.

Users can decide to show or hide tasks based on whether they are open or closed.

In your organization-wide sharing defaults, set the Timeline View Configuration and Filter Criterion objects to Public Read/Write in the Default External Access column. Use permission sets and profiles to give access to the fields you want to expose in the timeline.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Be sure that the objects that you’re adding to the timeline are related to the Account object. Tasks can be related to the patient account or to a case related to the patient account. Events must be related to the patient account.

1. From the Health Cloud - Lightning Admin page, find and select the Timeline View Configurations tab, and click **New**.
2. Enter the following:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42326e115">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42326e118">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e115 ">Timeline View Configuration Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e118 ">Name of the timeline event. This name appears only on setup pages.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e115 ">Object Category</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e118 ">Name of the category of objects that this event is related to. Use this field to
                  create a group of events. This name appears in the Select All Events menu in the console
                  timeline and the filter dropdown in the site timeline. By default, all preconfigured
                  objects are either <samp class="parmname">Engagement Data</samp> or <samp class="parmname">Medical
                    Data</samp>. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e115 ">Friendly Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e118 ">
                  <p>Label that appears in the timeline for the event.</p>
                  <div>
                    <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                      <div class="slds-media slds-media_responsive">
                        <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png" alt="Note"></span></div>
                        <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                          <p>The text in this field isn’t available for localization using the Translation
                            Workbench. To have this text appear in another language, clone the configuration record
                            and enter the text using the language you want to display. Then, set the Language field
                            of the new record to that language. You should also ensure that the cloned record has
                            the same values for the Object, Position Field, Detail Field, and Filter Criterion
                            fields as the original configuration record. </p>
                          <p>The system displays the label text that matches the user’s language setting.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e115 ">Object Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e118 ">
                  <p style="margin-bottom:0;">Name of the object that contains the field that is shown in the timeline. To ensure
                    correct results, use the exact spelling of the object—for example,
                    EhrMedicationPrescription__c.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e115 ">Detail Field</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e118 ">
                  <p>Name of the field that holds the text you want to display as an event on the
                    timeline.</p>
                  <p>For example, to display the name of a task, use the Subject field on the Task object.
                    The text from the Subject field shows on the timeline along with the icon that you select
                    for that type of timeline event. To display other fields from the object as hover text,
                    add them to the Hover Field Name field.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This field isn’t used in the Timeline for Health Cloud Empower component. </div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e115 ">Hover Field Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e118 ">
                  <p>Enter up to seven comma-separated field names from the object you want to display.
                    The values from this field appear as hover text for an event on the timeline. For example,
                    you can display fields like the due date, performer name, status, and the related problem
                    for tasks. Make sure to use the API field name and not the field label. Valid field types are:</p>
                  <ul>
                    <li>Date</li>
                    <li>Combobox</li>
                    <li>Number</li>
                    <li>Picklist</li>
                    <li>Text</li>
                  </ul>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This field isn’t used in the Timeline for Health Cloud Empower
                        component.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e115 ">Position Field</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e118 ">Date field that the system uses to position the event chronologically on the correct
                  date on the timeline. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e115 ">Graphical Icon</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e118 ">
                  <p>Name of the image file that represents the event on the timeline. Upload the image
                    file to the Health Cloud Assets folder in the Documents tab. </p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> For images to display
                        with the best results in the timeline, they must be within the recommended file and frame
                        size. The recommended file size is up to 1 MB. Salesforce scales the image to roughly 48
                        x 48 pixels, so smaller images, and images with an aspect ratio of 1:1 (square) provide
                        the best results. </div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e115 ">Sort Order</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e118 ">
                  <p>Indicates the vertical order that the events appear when the timeline has more than
                    one event on the same date. If you clone a configuration record so that you can localize
                    the label, then also modify the sort order. Since you can’t have two records with the same
                    assigned sort order, create a different version number for the new record. For example, if
                    the English record has <kbd>3</kbd> in the <samp class="parmname">Sort Order</samp>
                    field, then assign the Spanish version <kbd>3.1</kbd>.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This field isn’t
                        used in the Timeline for Health Cloud Empower component. </div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e115 ">Active</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e118 ">Select to activate this field and have it appear on the timeline.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e115 ">Patient Account Lookup</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e118 ">
                  <p>Name of the lookup to display on the timeline when multiple lookups to Account
                    exist. The default for this field is Account__c. </p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> To use delivered Account lookups
                        for standard objects like Contact or Task, you must append <kbd>Id</kbd> to
                        the lookup field name. For example, to configure a lookup from Contact to Account, use
                        <kbd>AccountId</kbd> in this field. Similarly, for a lookup from Task to
                        What, use <kbd>WhatId</kbd>.
                      </div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e115 ">Filter Criterion</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e118 ">The name of the collection of filters that apply to this configuration. To create
                  the filter logic for this specific configuration setting, use the Timeline Filter
                  component at the bottom of the tab.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e115 ">Language</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e118 ">The setting that specifies the language of the text in the <samp class="parmname">Friendly
                    Name</samp> field.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e115 ">Show on Load</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e118 ">
                  <p>Select to have this event appear by default on the timeline when the page first loads. </p>
                  <p style="margin-bottom:0;">All timeline configurations that have the <samp class="parmname">Active</samp> checkbox selected
                    are available to appear on the timeline when they’re selected using the events filter.
                    But only those configuration records with the <samp class="parmname">Show on Load</samp> setting
                    selected appear on the timeline by default. </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e115 ">Configuration Target</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42326e118 ">
                  <p style="margin-bottom:0;">Select the timelines in which to display these fields. You can create one configuration
                    record for patient sites and one for the Health Cloud console. To show the same fields in
                    both the Health Cloud console and the Timeline for Health Cloud Empower component, select
                    them both.</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note If you don’t see a field on the tab, add it to the Timeline View Configuration object’s page layout. You may also have to add it to the patient account lookup. Also be sure to configure visibility for each field according to your organization’s needs.
3. Save your changes.
    
    When you create a configuration record, the Timeline Filter doesn’t appear until you’ve saved the configuration.
4. The Timeline Filter component comes with a default row. To add filters, click **Add Row**.
5. In the first row, click inside the first lookup and type the name of the record to use as a filter. The field displays a dynamic list of matching records when you start typing in the lookup field.
6. In the second lookup field, type the name of the field in that record to display.
    
    For example, select a priority level for tasks that you want to appear in the timeline.
7. Choose a filter operator.
    
    The operator in a filter is like the verb in a sentence. Use an operator to specify the action you want the filter to take.
8. Enter a value to either match or exclude.
    
    The values that appear in this field are dependent on the type of field you select. For example, if you select High Priority for tasks, a checkbox field with the value True appears.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note There are some filter criteria limitations to consider.
    
    - **None** is not a value available in picklists.
    - If you select an ID field as a criterion, make sure that you enter a valid ID. ID values are not validated.
    - If you select a Date field as a criterion, make sure that you don't leave its value blank or null.
9. Add more rows, if necessary.
10. If you have multiple filter rows, you can fine-tune your criteria further. Enter a logical expression in the **Filter Logic** text box that applies filter logic operators to your filters.
    
    - You can apply the filter logic operators **AND** and **OR**. For example, the expression **(1 AND 2) OR 3** finds records that match both Filter 1 and Filter 2, or Filter 3. Filter rows that you don't specify in the expression are ignored.
    - If you leave the **Filter logic** text box empty, the default operator **AND** is applied to all your filter rows.
11. Click **Next**.
12. Enter the name for the list.
13. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_example.png)

Example For example, to display tasks in both the console and the site, use the Task object.

 
| Field | Description |
| --- | --- |
| Timeline View Configuration Name | Tasks |
| Object Category | Engagement Data |
| Friendly Name | Tasks |
| Object Name | Task |
| Detail Field | Subject |
| Hover Field Name | Subject, ActivityDate |
| Position Field | ActivityDate |
| Graphical Icon | timeline\_icon\_check\_png |
| Sort Order | 3 |
| Active | Selected |
| Patient Account Lookup | WhatId |
| Filter Criterion |   |
| Language | English (United States) |
| Show on Load | Selected |
| Configuration Target | Health Cloud Console App; Timeline For Health Cloud Empower |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note For custom lookups on activities to account, the following limitations are applicable on task records fetched for the patient timeline for non-admin users:

- The patient timeline displays a maximum of 500 records.
- The records appear in descending order of the activity date and the last modified date.
- The patient timeline does not display archived records.