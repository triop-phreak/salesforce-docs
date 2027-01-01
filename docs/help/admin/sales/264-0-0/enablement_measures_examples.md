---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b55869b562104bd9a0d3a840723a24d825c73f3dd5f860346b832fc9b76cb513
title: Enablement Measures Examples
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/enablement_measures_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.enablement_measures_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56811c0746ce7c79872d8bc943a18a8a13c48f7368d381e2d3595672403bd441
description: Find inspiration for creating Enablement measures that track job-related activity for your Enablement program outcomes and milestones. For some examples, a Salesforce admin must set up other features or create custom objects, fields, or picklists. Some examples offer There can be multiple ways to track the same behavior or goal, so you can consider multiple options. To further refine the specific activity that a measure tracks, combine field filters from multiple examples
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Enablement Measures Examples

Find inspiration for creating Enablement measures that track job-related activity for your Enablement program outcomes and milestones. For some examples, a Salesforce admin must set up other features or create custom objects, fields, or picklists. Some examples offer There can be multiple ways to track the same behavior or goal, so you can consider multiple options. To further refine the specific activity that a measure tracks, combine field filters from multiple examples

## Customer Service Examples

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3030e48">What You’re Measuring</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3030e51">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3030e54">Who, When, How</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3030e57">Field Filters</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3030e60">Required User Action</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="What You’re Measuring" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e48 ">Number of resolved cases.</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e51 ">Case</td>

            <td data-label="Who, When, How" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e54 ">
              <ul>
                <li>Display Field: Subject</li>

                <li>User Field: Created By</li>

                <li>Date Field: Date/Time Closed</li>

                <li>Calculation Method: Count</li>

              </ul>
            </td>

            <td data-label="Field Filters" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e57 ">Field Filter: Status Equals Closed</td>

            <td data-label="Required User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e60 ">The user listed in the Created By field must create a case and set the Status
              field to Closed. The user is credited for meeting this goal on the date and time
              recorded in the Date/Time Closed field.</td>

          </tr>
        </tbody>
      </table>

## Einstein Conversation Insights (ECI) Examples

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-enablement-264-0-0-production-enus/faa46196-3f54-49d8-8d7a-71a19e13e294/images/icon_important.png)

Important ECI isn’t supported in Developer Edition, isn’t supported in Partner Enablement programs in Experience Cloud sites, and isn’t included with Enablement Lite. However, if you’re trying Enablement Lite and your company already uses ECI, you can still use ECI measures with Enablement Lite programs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3030e131">What You’re Measuring</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3030e134">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3030e137">Who, When, How</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3030e140">Field Filters</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3030e143">Required User Action</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="What You’re Measuring" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e131 ">
              <p>Number of customer calls with keywords mentioned.</p>
              <p>This measure requires a
                Salesforce admin to <a href="https://help.salesforce.com/s/articleView?id=sales.call_coaching_setup_insights.htm&amp;language=en_US" target="_blank">set up
                  ECI Call Insights</a> and to create custom call insights for any keywords you
                want to follow.</p>
              <p style="margin-bottom:0;">For example, add key phrases from your company call scripts
                or sales playbooks, or the names of products that you want sales reps to drive
                sales for.</p>
            </td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e134 ">Unified Voice Call</td>

            <td data-label="Who, When, How" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e137 ">
              <ul>
                <li>Related Object: Unified Voice Call Participant</li>

                <li>Unified Voice Call Participant Field Filters: <ul>
                    <li>Filter Logic: All conditions met (AND)</li>
                    <li>Field Filter 1: Person ID Equals User whose work is measured</li>
                    <li>Field Filter 2: Participant Type Equals From</li>
                  </ul>
                </li>

              </ul>
              <ul>
                <li>Related Object: Unified Activity Insight</li>

                <li>Unified Activity Insight Field Filters: <ul>
                    <li>Filter Logic: All conditions met (AND)</li>
                    <li>Field Filter 1: Insight Type Equals the name of the ECI call insight that
                      includes keywords that you want to track.</li>
                    <li>Field Filter 2: Aggregated Keyword Occurrences Greater or Equal to the
                      number of times you require users to use keywords on each call.</li>
                  </ul>
                </li>

              </ul>
            </td>

            <td data-label="Field Filters" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e140 ">
              <ul>
                <li>Display Field: Unified Voice Call ID</li>

                <li>User Field: Voice Call (Voice Call ID).Owner ID</li>

                <li>Date Field: Activity Date and Time</li>

                <li>Calculation Method: Count</li>

              </ul>
            </td>

            <td data-label="Required User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e143 ">The call owner must say the keywords identified in the ECI call insight the
              total number of times that you specified in the field filter. Both calls that the
              call owner creates and calls that the call owner participates in qualify for this
              measure. The call owner is credited for meeting this goal on the date and time
              recorded in the Activity Date and Time field.</td>

          </tr>
        </tbody>
      </table>

## Opportunity Examples

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3030e251">What you’re measuring</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3030e254">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3030e257">Who, When, How</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3030e260">Field Filters</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3030e263">Required User Action</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="What you’re measuring" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e251 ">
              <p>Number of deals in pipeline </p>
              <p style="margin-bottom:0;">This measure requires Salesforce admins to <a href="https://help.salesforce.com/s/articleView?id=sales.sales_core_opp_contact_setup.htm&amp;language=en_US" target="_blank">set up and customize
                  opportunity contact roles</a>.</p>
            </td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e254 ">Opportunity</td>

            <td data-label="Who, When, How" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e257 ">
              <ul>
                <li>Display Field: Name</li>

                <li>User Field: Created By or Owner ID</li>

                <li>Date Field: Created Date, Due Date, or the date field that represents when an
                  opportunity is considered in the pipeline</li>

                <li>Calculation Method: Count</li>

              </ul>
            </td>

            <td data-label="Field Filters" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e260 ">
              <p>Field Filters: </p>
              <ul>
                <li>Stage Equals the Stage field value or values that represent your
                  pipeline.</li>
                <li>If counting the number of deals for a specific product line, add a related
                  object for Opportunity Product and set a filter for Opportunity Product Name
                  Equals the product field value that you want to count deals for.</li>
              </ul>
            </td>

            <td data-label="Required User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e263 ">
              <p>The opportunity owner or the user listed in the Created By field must set the
                Stage field to one of the values that you specified in the field filter. The user is
                credited for meeting this goal on the created date, due date, or the date field that
                represents when an opportunity is considered in the pipeline.</p>
              <p style="margin-bottom:0;">If counting the
                number of deals for a specific product line, the user must also set the
                Opportunity Product Name field to the value that you specified in the field
                filter.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="What you’re measuring" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e251 ">Number of deals qualified for a target persona.</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e254 ">Opportunity</td>

            <td data-label="Who, When, How" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e257 ">
              <ul>
                <li>Display Field: Name</li>

                <li>User Field: Created By or Owner ID</li>

                <li>Date Field: Close Date</li>

                <li>Calculation Method: Count</li>

              </ul>
            </td>

            <td data-label="Field Filters" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e260 ">
              <ul>
                <li>Opportunity Field Filter: Stage Equals Qualification</li>

                <li>Related Object: Opportunity Contact Role</li>

                <li>Opportunity Contact Role Field Filter: Role Equals the value for the persona
                  that you want to target.</li>

              </ul>
            </td>

            <td data-label="Required User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e263 ">The opportunity owner must set the Stage field to Qualification and the Role
              field to the value that you indicated in the field filter. The user is credited for
              meeting this goal on the date they provide in the Close Date field.</td>

          </tr>
          <tr class="">
            <td data-label="What you’re measuring" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e251 ">Number of deals that meet a minimum deal size.</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e254 ">Opportunity</td>

            <td data-label="Who, When, How" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e257 ">
              <ul>
                <li>Display Field: Name</li>

                <li>User Field: Owner ID</li>

                <li>Date Field: Close Date</li>

                <li>Calculation Method: Count</li>

              </ul>
            </td>

            <td data-label="Field Filters" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e260 ">
              <ul>
                <li>Filter Logic: All conditions are met (AND)</li>

                <li>Field Filter 1: Stage Equals Closed Won</li>

                <li>Field Filter 2: Amount Greater or Equal to the minimum amount you want each
                  deal to meet.</li>

              </ul>
            </td>

            <td data-label="Required User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e263 ">The opportunity owner must set the Stage field to Closed Won and the Amount
              field must meet the minimum requirement that you set in the field filter. The user
              is credited for meeting this goal on the date they provide in the Close Date
              field.</td>

          </tr>
          <tr class="">
            <td data-label="What you’re measuring" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e251 ">Number of deals won for a specific product.</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e254 ">Opportunity</td>

            <td data-label="Who, When, How" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e257 ">
              <ul>
                <li>Display Field: Name</li>

                <li>User Field: Owner ID</li>

                <li>Date Field: Close Date</li>

                <li>Calculation Method: Count</li>

              </ul>
            </td>

            <td data-label="Field Filters" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e260 ">
              <ul>
                <li>Opportunity Field Filter: Stage Equals Closed Won</li>

                <li>Related Object: Opportunity Product</li>

                <li>Opportunity Product Field Filter: Opportunity Product Name Equals the name of
                  the product that you want to count deals for.</li>

              </ul>
            </td>

            <td data-label="Required User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e263 ">The opportunity owner must set the Stage field to Closed Won and the
              Opportunity Product Name field to the product name you set in the field filters. The
              user is credited for meeting this goal on the date they provide in the Close Date
              field.</td>

          </tr>
          <tr class="">
            <td data-label="What you’re measuring" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e251 ">
              <p>Number of deals won using a company playbook.</p>
              <p>This measure requires
                Salesforce admins to add a customization to track whether your company playbook
                was used to win a deal. </p>
              <p style="margin-bottom:0;">For example, Salesforce admins can add the custom
                field Playbook Used.</p>
            </td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e254 ">Opportunity</td>

            <td data-label="Who, When, How" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e257 ">
              <ul>
                <li>Display Field: Name</li>

                <li>User Field: Owner ID</li>

                <li>Date Field: Close Date</li>

                <li>Calculation Method: Count</li>

              </ul>
            </td>

            <td data-label="Field Filters" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e260 ">
              <ul>
                <li>Filter Logic: All conditions are met (AND)</li>

                <li>Field Filter 1: Stage Equals Closed Won</li>

                <li>Field Filter 2: Playbook Used Equals Yes (or your equivalent
                  customization)</li>

              </ul>
            </td>

            <td data-label="Required User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e263 ">The opportunity owner must set the Stage field to Closed Won and the Playbook
              Used field to Yes (or your equivalent customization). The user is credited for
              meeting this goal on the close date.</td>

          </tr>
          <tr class="">
            <td data-label="What you’re measuring" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e251 ">
              <p>Number of deals won with more than two products. </p>
              <p>This measure requires
                Salesforce admins to add a customization to track the number of products that are
                included on a deal. </p>
              <p style="margin-bottom:0;">For example, Salesforce admins can add the custom field
                Product Count.</p>
            </td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e254 ">Opportunity</td>

            <td data-label="Who, When, How" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e257 ">
              <ul>
                <li>Display Field: Name</li>

                <li>User Field: Owner ID</li>

                <li>Date Field: Close Date</li>

                <li>Calculation Method: Count</li>

              </ul>
            </td>

            <td data-label="Field Filters" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e260 ">
              <ul>
                <li>Filter Logic: All conditions are met (AND)</li>

                <li>Field Filter 1: Stage Equals Closed Won</li>

                <li>Field Filter 2: Product Count Greater or 2 (or your equivalent
                  customization)</li>

              </ul>
            </td>

            <td data-label="Required User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e263 ">The opportunity owner must set the Stage field to Closed Won and the Playbook
              Used field to Yes (or your equivalent customization). The user is credited for
              meeting this goal on the close date.</td>

          </tr>
          <tr class="">
            <td data-label="What you’re measuring" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e251 ">Total amount of revenue in pipeline.</td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e254 ">Opportunity</td>

            <td data-label="Who, When, How" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e257 ">
              <ul>
                <li>Display Field: Name</li>

                <li>User Field: Owner ID</li>

                <li>Date Field: Created Date, Due Date, or the Date field that represents when an
                  opportunity is considered in the pipeline</li>

                <li>Calculation Method: Sum</li>

                <li>Field for Calculation: Amount Field</li>

              </ul>
            </td>

            <td data-label="Field Filters" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e260 ">
              <p>Field Filters:</p>
              <ul>
                <li>Stage equals the Stage field value or values that represent your
                  pipeline.</li>

                <li>If counting the number of deals for a specific product line, add a related
                  object for Opportunity Product and a filter for Opportunity Product Name Equals
                  the product field value that you want to count deals for.</li>

              </ul>
            </td>

            <td data-label="Required User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e263 ">
              <p>The opportunity owner or user listed in the Created By field must set the Stage
                field to one of the values that you specified in the field filter. The user is
                credited for adding the monetary amount in the Amount field to their pipeline on the
                created date, due date, or the date field that represents when an opportunity is
                considered in the pipeline.</p>
              <p style="margin-bottom:0;">If counting the number of deals for a specific product
                line, the user must also set the Opportunity Product Name field to the value that
                you specified in the field filter.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="What you’re measuring" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e251 ">
              <p>Total amount of upsells generated. </p>
              <p>This measure requires your Salesforce
                admin to add a customization to track deal expansions.</p>
              <p style="margin-bottom:0;">For example,
                Salesforce admins can create the custom picklist value Expansion for the Type
                field.</p>
            </td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e254 ">Opportunity</td>

            <td data-label="Who, When, How" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e257 ">
              <ul>
                <li>Display Field: Name</li>

                <li>User Field: Owner ID</li>

                <li>Date Field: Close Date</li>

                <li>Calculation Method: Sum</li>

                <li>Field for Calculation: Amount</li>

              </ul>
            </td>

            <td data-label="Field Filters" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e260 ">
              <ul>
                <li>Filter Logic: Custom logic is met (OR/AND) </li>

                <li>Custom Logic: 1 AND (2 or 3)</li>

                <li>Field Filter 1: Stage Equals Closed Won</li>

                <li>Field Filter 2: Type Equals Existing Business</li>

                <li>Field Filter 3: Type Equals Expansion</li>

              </ul>
            </td>

            <td data-label="Required User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e263 ">The user opportunity owner must set the Stage field to Closed Won, and the Type
              field to either Existing Business or Expansion. The user gets credit for meeting
              this goal on the close date.</td>

          </tr>
        </tbody>
      </table>

## Task and Event Examples

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3030e682">What you’re measuring</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3030e685">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3030e688">Who, When, How</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3030e691">Field Filters</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3030e694">Required User Action</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="What you’re measuring" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d3030e682 ">
              <p>Number of discovery calls booked.</p>
              <p>This measure requires
                Salesforce admins to add a customization for tracking the status of discovery
                calls.</p>
              <p style="margin-bottom:0;">For example, on Task or Event, Salesforce admins can add the custom
                picklist value Discovery Call to the Type field, set the Field-Level Security for
                Type to Edit Access, and add Type to the object page layout.</p>
            </td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e685 ">Task</td>

            <td data-label="Who, When, How" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e688 ">
              <ul>
                <li>Display Field: Subject</li>

                <li>User Field: Created By or Assigned To</li>

                <li>Date Field: Created Date or Due Date</li>

                <li>Calculation Method: Count</li>

              </ul>
            </td>

            <td data-label="Field Filters" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e691 ">
              <ul>
                <li>Filter Logic: All conditions are met (AND)</li>

                <li>Field Filter 1: Type Equals Discovery Call (or your equivalent
                  customization)</li>

                <li>Field Filter 2: Status Equals Completed</li>

              </ul>
            </td>

            <td data-label="Required User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e694 ">The user listed in the Created By or Assigned To field must complete a task in
              which the Type field is set to Discovery Call (or your equivalent customization).
              The user is credited for meeting this goal on the created date or due date.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e685 ">Event</td>

            <td data-label="Who, When, How" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e688 ">
              <ul>
                <li>Display Field: Subject</li>

                <li>User Field: Created By or Assigned To</li>

                <li>Date Field: Created Date</li>

                <li>Calculation Method: Count</li>

              </ul>
            </td>

            <td data-label="Field Filters" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e691 ">Type Equals Discovery Call (or your equivalent customization)</td>

            <td data-label="Required User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e694 ">The user listed in the Created By or Assigned To field must conduct an event in
              which the Type field is set to Discovery Call (or your equivalent customization).
              The user is credited for meeting this goal on the created date. </td>

          </tr>
          <tr class="">
            <td data-label="What you’re measuring" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e682 ">
              <p>Number of meetings with a target customer persona. </p>
              <p style="margin-bottom:0;">This measure requires
                Salesforce admins to add a customization to track the target persona who
                participated in the meeting. It also requires Salesforce admins to set the
                Field-Level Security for the Type to field to Edit Access, and add Type to the
                object page layout.</p>
            </td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e685 ">Event</td>

            <td data-label="Who, When, How" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e688 ">
              <ul>
                <li>Display Field: Subject</li>

                <li>User Field: Assigned To</li>

                <li>Date Field: End Date</li>

                <li>Calculation Method: Count</li>

              </ul>
            </td>

            <td data-label="Field Filters" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e691 ">
              <ul>
                <li>Filter Logic: All conditions are met (AND)</li>

                <li>Field Filter 1: Type Equals Meeting</li>

                <li>Field Filter 2: Add a filter for the custom field your company uses to track
                  the participating persona.</li>

              </ul>
            </td>

            <td data-label="Required User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e694 ">The user listed in the Created By or Assigned To field must conduct an event in
              which they set the Type field to Meeting and provides a value for the field used to
              track the participating persona. The user is credited for meeting this goal by the
              event end date.</td>

          </tr>
          <tr class="">
            <td data-label="What you’re measuring" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d3030e682 ">
              <p>Number of completed demos.</p>
              <p>This measure requires Salesforce
                admins to add a customization for tracking demos.</p>
              <p style="margin-bottom:0;">For example, on Task or
                Event, Salesforce admins can add the custom picklist value Demo to the Type field,
                set the Field-Level Security for Type to Edit Access, and add Type to the object
                page layout.</p>
            </td>

            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e685 ">Task</td>

            <td data-label="Who, When, How" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e688 ">
              <ul>
                <li>Display Field: Subject</li>

                <li>User Field: Created By or Assigned To</li>

                <li>Date Field: Created Date or Due Date</li>

                <li>Calculation Method: Count</li>

              </ul>
            </td>

            <td data-label="Field Filters" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e691 ">Field Filter: Type Equals Demo (or your equivalent customization) </td>

            <td data-label="Required User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e694 ">The user listed in the Created By or Assigned To field must set the Type field
              to Demo (or your equivalent customization). The user is credited for meeting this
              goal on the created date or due date.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e685 ">Event</td>

            <td data-label="Who, When, How" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e688 ">
              <ul>
                <li>Display Field: Subject</li>

                <li>User Field: Created By or Assigned To</li>

                <li>Date Field: Created Date</li>

                <li>Calculation Method: Count</li>

              </ul>
            </td>

            <td data-label="Field Filters" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e691 ">Field Filter: Type Equals Demo (or your equivalent customization) </td>

            <td data-label="Required User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d3030e694 ">The user listed in the Created By or Assigned To field must conduct an event in
              which the Type field is set to Demo (or your equivalent customization). The user is
              credited for meeting this goal on the created date.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Considerations for Creating and Editing Measures](https://help.salesforce.com/s/articleView?id=sales.enablement_measures_considerations.htm&release=264.0.0&type=5 "Work with your business operations expert and other Enablement team members to carefully identify the objects and fields you want to use for tracking job-related activity. Before you start creating or editing measures, review how you can safely modify prebuilt measures or measures that are already used in published programs. See how you can preview measures, handle invalid measures, and create more elaborate measures using related and custom objects.")
- [Guidelines for Creating Einstein Conversation Insights Measures for Conversation-Based Goals](https://help.salesforce.com/s/articleView?id=sales.enablement_measures_eci_guidelines.htm&release=264.0.0&type=5 "To add conversation-based goals to your Enablement programs using voice and video calls recorded with Einstein Conversation Insights (ECI), create a measure that uses ECI objects. Learn guidelines for building successful ECI measures, such as which parameters are required. Also, get ideas for incorporating ECI Call Insights into your programs, such as counting key phrases that call owners mention during their customer calls.")
- [Set Field-Level Security for a Field on All Profiles](https://help.salesforce.com/s/articleView?id=platform.users_fields_fls.htm&language=en_US)
- [Create Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layoutcreate.htm&language=en_US)
- [_Trailhead_: Understand Custom and Standard Objects](https://trailhead.salesforce.com/content/learn/modules/data_modeling/objects_intro)