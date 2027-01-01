---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 408addeaf834ed6f48af2eb85d5afd3400796fc6c34bbee2a875e0a04c9aacc9
title: Create an Activity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_activity.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_activity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4cf956c264a2fba18c5a35aff21c4feabf4ee3c643d1b07248e2dd1c44d88098
description: "To automatically relate an activity to visits, create an activity and then add a visit template to the activity. Whenever a visit is created by using this visit template, the activity is automatically added to the visit. You can create two types of activities: standard and event-driven."
products:
  - Consumer Goods
release: "264"
---
# Create an Activity

To automatically relate an activity to visits, create an activity and then add a visit template to the activity. Whenever a visit is created by using this visit template, the activity is automatically added to the visit. You can create two types of activities: standard and event-driven.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33551e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e63 ">To create activities:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e63 ">
              <p>CGCloud Supervisor </p>
              <p>OR</p>
              <p>CGCloud Retail Supervisor User AND CGCloud Retail
                User</p>
              <p>OR</p>
              <p>CGCloud Sales User</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Sales User AND CGCloud Retail
                User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Activities**, and then click **New Activity**.
2. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33551e125">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33551e128">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d33551e125 d33551e128 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e125 ">Activity Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e128 ">Name of the activity.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e125 ">Valid From/Valid Thru</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e128 ">
                  <p>Validity period of the activity.</p>
                  <p style="margin-bottom:0;">Value in the Valid Thru field is calculated only
                    if Valid From + Duration is selected in an activity template. If the Valid From field is
                    changed, then the value of the Valid Thru field is updated. You can also update the field
                    manually.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e125 ">Activity Template</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e128 ">
                  <p>Active activity templates that have the same sales org as the user’s sales org. If
                    the user isn’t assigned to a sales org, values aren’t shown. </p>
                  <p style="margin-bottom:0;">The templates are shown
                    based on the sort value in ascending order. Records with the same sort value are sorted
                    alphabetically, and records with empty sort value appear at the beginning of the
                    list.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e125 ">Description</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e128 ">Description of the activity.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e125 ">Field Sales Activity</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e128 ">
                  <p>Holds the details of the field sales activity object. Field Sales Activity (FSA)
                    covers a set of job definition lists. For example, Field Sales Activity for "Promotional
                    Display" include these activities.</p>
                  <ul>
                    <li>Sell-In Display (Sales Rep)</li>
                    <li>Build Display (Merchandiser) </li>
                    <li>Check compliance of the display (Sales Rep) </li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e125 ">Active</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e128 ">Determines whether the activity is active.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e125 ">Promotion</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e128 ">
                  <p>Promotional reference of the activity. An activity can exist without a promotional
                    reference.</p>
                  <p style="margin-bottom:0;">You can select a promotion only after you select an activity template. You
                    can select only sellable promotions. Ensure that the promotion and the activity have the
                    same sales org.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e125 ">Visit Template</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e128 ">
                  <p>Visit template assigned to the activity.</p>
                  <ul>
                    <li>For event-driven activities, job lists created from an activity appear in all the
                      visits created using this template.</li>
                    <li>For standard activities, jobs appear in all the visits created using this
                      template.</li>
                  </ul>
                  <p style="margin-bottom:0;">You can select a visit template only after you select an activity template. Ensure
                    that the visit template and the activity have the same sales org. The templates appear
                    according to the sort order of a visit template in ascending order. Templates with no
                    sort order are shown at the end of the list.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e125 ">Sales Org</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e128 ">Sales org of the activity.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e125 ">Approval State</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e128 ">
                  <p>Indicates the approval state of the activity. </p>
                  <ul>
                    <li>Approved: Activity is created from a field sales activity.</li>
                    <li>Not Relevant: Activity is standalone. </li>
                    <li>Canceled: The field sales activity is canceled. The approval state of associated job
                      definition templates is also set to Canceled.</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e125 ">Owner</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e128 ">Shows details of the user who created the activity, which are auto populated and
                  seen in the UI only after the activity is created.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d33551e125 d33551e128 ">Description</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e125 ">Description Language 1/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e128 ">
                  <p>Description of the activity in the languages configured for the sales org.</p>
                  <p style="margin-bottom:0;">When
                    the activity is created from a field sales activity, this field is preset with the
                    description from the field sales activity.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d33551e125 d33551e128 ">Settings (The fields in this section are visible only in
                  the Edit mode.)</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e125 ">Consider Listing</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e128 ">
                  <p>Indicates whether the listed products are considered for creating surveys.</p>
                  <p style="margin-bottom:0;">If this
                    option is selected, products included in the assortment list of a customer are shown in
                    the View Surveys tab of a visit.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e125 ">Consider History</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e128 ">
                  <p>Indicates whether historical products are considered for creating surveys.</p>
                  <p>If this
                    option is selected, historical products are shown in the View Surveys tab of a visit. The
                    account-specific list of historical products is shown on the tab.</p>
                  <p style="margin-bottom:0;">Products that are
                    manually added to a survey are included in the list of historical products.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e125 ">Consider Products </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e128 ">Indicates whether the listed products are considered for creating surveys.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e125 ">Default Management Type </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e128 ">
                  <p>Default management type that's considered by the automatic activity-activation
                    process for generating job lists. </p>
                  <ul>
                    <li>Sales</li>
                    <li>Service</li>
                    <li>Consultant</li>
                  </ul>
                  <p style="margin-bottom:0;">The default value is Sales. The process considers only the managers assigned to
                    the customer.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e125 ">User Policy</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e128 ">
                  <p>User policy followed by the automatic activity-activation process for determining
                    Customer Managers to whom job lists are assigned. The options are:</p>
                  <ul>
                    <li>All: The system creates job lists for all users assigned to the customer.</li>
                    <li>Only Main: The system creates a job list for the main manager of a customer. If
                      multiple main managers exist, the system considers the manager who's assigned the
                      manager role for the longest period.</li>
                    <li>First: If already assigned, the system creates a job list for the main manager.
                      Otherwise, a job list is created for any manager assigned to the customer. If more than
                      one manager exists, the system considers the manager who's assigned the manager role for
                      the longest period.</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d33551e125 d33551e128 ">Score Settings (The fields in this section are visible only
                  in the Activity View or Edit mode.)</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e125 ">Consider Score </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e128 ">Indicates whether an activity is score-relevant. The default value is No.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e125 ">Activity Score (100%) </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e128 ">Activity score that's considered for activity-performance evaluation. If the
                  Consider Score option is set to Yes, ensure that the activity score is greater than
                  zero.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e125 ">Threshold Fulfilled &gt; (%) </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e128 ">Upper threshold limit for an activity score.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e125 ">Threshold Partially Fulfilled &gt; (%) </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e128 ">Lower threshold limit for an activity score.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e125 ">Activity Question Score </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33551e128 ">Sum of the score values for all questions in the activity. The value of the field is
                  calculated automatically and is non-editable.</td>

              </tr>
            </tbody>
          </table>
3. Save your changes.

- **[Create Conditional Questions](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_conditional_questions.htm&release=264.0.0&type=5)**  
    Create dynamic questions to save time and avoid confusion. A child question is shown only if the condition for a parent condition is fulfilled. For example, for the parent question, Number of POS in the store? if the field rep selects 1 as the answer, the child question that appears is, Is the POS working fine?