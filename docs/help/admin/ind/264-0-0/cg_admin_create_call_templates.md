---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce17492e001405d9173d0db093bb84a43ebf2e9714686091a3587c06e96f96ea
title: Create a Visit Template (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_admin_create_call_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_admin_create_call_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0c18218d51189e2ac5c4b3813922fc577bcc5b55da6c714622550ce662d37b5
description: Use visit templates to control visit rules and create types of visits. The visit icons visible on mobile devices depend on the meta type that you select during visit creation.
products:
  - Consumer Goods
release: "264"
---
# Create a Visit Template (Enhanced Model)

Use visit templates to control visit rules and create types of visits. The visit icons visible on mobile devices depend on the meta type that you select during visit creation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74959e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e63 ">To create a visit template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e63 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Visit Templates**, and then click **New**.
2. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74959e119">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74959e122">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d74959e119 d74959e122 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Visit Template Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">Name of a visit template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Active</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">Indicates whether a call template is active. You can use only active templates to
                  create visits. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Meta Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">
                  <p>Meta type of a template. The options are:</p>
                  <ul>
                    <li>Call</li>
                    <li>Delivery Visit</li>
                    <li>Van Sales</li>
                    <li>Merchandising</li>
                    <li>Service</li>
                    <li>Phone</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Sales Org</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">Sales org of a visit template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">User Roles</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">User roles that you assign to a visit template. Only the users with the roles added
                  in a visit template can use the visit template to create calls.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Auto Status</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">
                  <p>The status that's assigned to a visit that's created by using a visit template
                    during automatic visit planning. The options are:</p>
                  <ul>
                    <li>Planned</li>
                    <li>Completed</li>
                    <li>Abandoned</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Owner</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">Owner of a visit template. The field is auto-populated with the user who creates the
                  visit template. You can transfer the ownership to another user.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d74959e119 d74959e122 ">Language Description</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Description Language 1/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">Description of a visit template in the languages configured for the sales
                  org.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d74959e119 d74959e122 ">General</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Default Duration</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">Default visit duration in minutes.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Company Required</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">
                  <p>Determines whether a visit is customer-related or customer-independent. The options are:</p>
                  <ul>
                    <li>Not Required: You can create a visit without a customer.</li>
                    <li>Mandatory: You can’t create a visit without a customer.</li>
                  </ul>
                  <p style="margin-bottom:0;">The configuration is relevant when you create non-customer visits, such as private
                    calls.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Check Overlap</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">Indicates whether to check for overlaps when you create calls. If you select this
                  option, the system checks if a current visit overlaps with any other visits. The Check
                  Overlap field validates visits that overlap only during automatic visit planning in the
                  desktop app. This setting doesn’t apply to the mobile app nor for any other planning
                  option. Only visits in Planned state are considered.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Add Job Policy</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">
                  <p>Indicates whether you can manually add tasks and survey questions to visits.</p>
                  <p style="margin-bottom:0;">The
                    Consumer Goods Cloud Offline mobile app doesn't use this field. It's used only in the
                    Consumer Goods Cloud desktop or online mobile app.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Display Promotions</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">Indicates whether valid promotions for the customer selected for a visit creation
                  are shown in the Promotions tab of the Visit Detail page.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Sort</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">Alphanumeric definition that sorts the visit templates when you create visits using
                  a mobile device.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Creation Platform</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">
                  <p>Platform that you can use a visit template on. The options are:</p>
                  <ul>
                    <li>Both: To create visits from the Consumer Goods Cloud offline mobile app or the
                      Consumer Goods Cloud app.</li>
                    <li>Mobility: To create visits from only the Consumer Goods Cloud offline mobile app. </li>
                    <li>Laptop: To create visits from only the Consumer Goods Cloud app.</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Promotion Finding Lead Time</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">
                  <p>Number of days to consider for finding future promotions to include in a visit.
                    Promotions that are valid for the period are calculated as Visit Start Date + Promotion
                    Finding Lead Time. These promotions appear in a visit.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Only promotions that have at
                        least one tactic valid during the calculated time appear in a visit.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Sync Options</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">
                  <p>Defines the sync settings for a visit. The options are:</p>
                  <ul>
                    <li>No: Visits aren't immediately synced through background sync.</li>
                    <li>Complete Call: Completed visits are immediately synced through background sync.</li>
                    <li>Cancel Call: Canceled visits are immediately synced through background sync.</li>
                    <li>Complete and Cancel Call: Canceled and completed visits are immediately synced
                      through background sync.</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Mobility Relevant</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">Indicates whether a visit that you created can be used on mobile devices.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Mobility User Guidance</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">Process navigation that's used when you execute a visit on mobile devices.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Mobility Color</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">This visit template uses color is to highlight visits in the calendar on mobile
                  devices.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">KPI Relevant</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">Identifies the KPIs to capture during a visit.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d74959e119 d74959e122 ">Deletion or Cancellation Related</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Delete Allowed</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">Indicates whether a visit can be deleted. If you select this field, you can delete
                  visits of all status types, except the completed visits.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Cancel Reason Required</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">Indicates whether the user must provide a reason for visit
                  cancellation.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d74959e119 d74959e122 ">Capture Time and Location</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Capture Proceeding Time</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">Indicates whether the duration of a call is measured during call execution.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Update Planned Times </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">Indicates whether the call time is updated as per the measured time.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Location Capture at Cancel</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">Indicates whether the user's GPS location is recorded during visit
                  cancellation.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Location Capture at Complete</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">Indicates whether GPS coordinates are stored when you complete a call.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d74959e119 d74959e122 ">Survey Related</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Historical Products</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">
                  <p>Determines whether and how historical products are considered when determining the
                    list of products to be surveyed in a visit:</p>
                  <ul>
                    <li>No: Products surveyed in previous visits aren’t considered for a survey.</li>
                    <li>All: Products surveyed in previous visits are considered regardless of the visit
                      template used to create visits.</li>
                    <li>Same Meta: Products surveyed in the previous visits created using the same visit
                      template are considered for the survey.</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d74959e119 d74959e122 ">Media Related</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Tag Media Date and Time</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">Indicates whether the date and time of media captured during visit execution on
                  mobile devices is stored.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Tag Media Geo Location</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">Indicates whether GPS coordinates of media captured are stored on a mobile device
                  during visit execution.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Deviation Threshold</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">Evaluates the deviation between the customer location and the user location when you
                  capture pictures or video.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e119 ">Max. Number of Pictures</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d74959e122 ">Maximum number of pictures that a user can capture and attach to a visit. We
                  recommend that you enter a value less than or equal to 10.</td>

              </tr>
            </tbody>
          </table>
3. Save your changes.