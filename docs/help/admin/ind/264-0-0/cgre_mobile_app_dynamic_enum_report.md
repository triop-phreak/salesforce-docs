---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d3a968d7ff58ae78be38a67ef778ed7d1d773c834e969f06bc1c9d8ef012783
title: Generate Dynamic Enum Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_mobile_app_dynamic_enum_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_dynamic_enum_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b802f428b1f7c814a453a1d742de606d6ca389ac8be082e6dffbc1b03dc68ca
description: Review the dynamic enums and allowed values used by the Consumer Goods Cloud offline mobile app on the Consumer Goods Cloud Enhanced Platform Data Model.
products:
  - Consumer Goods
release: "264"
---
# Generate Dynamic Enum Report

Review the dynamic enums and allowed values used by the Consumer Goods Cloud offline mobile app on the Consumer Goods Cloud Enhanced Platform Data Model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

## Dynamic Enum Specifications

A dynamic enum is a Universal Data Dictionary (UDD) field (`columnType="DYNAMICENUM"`, or `MULTIENUM` for multi-select) whose allowed values are defined by an `enum="<Name>"` attribute referencing an org-level `StandardValueSet`.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d3098e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e75 ">To view data model specifications:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e75 ">System Administrator or Customizer</td>
          </tr>
        </tbody>
      </table>

Review the dynamic enum specifications:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:18.666666666666664%">
          <col style="width:14.666666666666666%">
          <col style="width:13.333333333333334%">
          <col style="width:26.666666666666668%">
          <col style="width:26.666666666666668%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3098e106">Entity</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3098e109">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3098e112">Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3098e115">Summary</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3098e118">Values</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e106 ">AccountInternalOrgUnit</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e109 ">Priority</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e112 ">DYNAMICENUM</td>

            <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e115 ">Priority tier of the customer, shown as a medal icon on customer views to highlight the most important accounts.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e118 ">
              <ul>
                <li>A - Priority</li>

                <li>B - Priority</li>

                <li>C - Priority</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e106 ">AccountInternalOrgUnit</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e109 ">TradeClass</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e112 ">DYNAMICENUM</td>

            <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e115 ">Class of trade the customer belongs to (such as Retail), shown on the customer overview.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e118 ">
              <ul>
                <li>CC — Cash &amp; Carry</li>

                <li>ConvenienceStores</li>

                <li>DiscountStores</li>

                <li>Grocery</li>

                <li>Hotel</li>

                <li>Kiosk</li>

                <li>SM — Supermarket</li>

                <li>Retail</li>

                <li>Distributor</li>

                <li>Wholesale</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e106 ">AccountTeamMemberPeriod</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e109 ">RoleInTerritory2</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e112 ">DYNAMICENUM</td>

            <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e115 ">Role of a team member on the account, used to decide which activities and jobs that person sees.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e118 ">
              <ul>
                <li>Sales (default)</li>

                <li>Service</li>

                <li>CallCenter</li>

                <li>Consultant</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e106 ">AccountVisitSchedulePlan</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e109 ">BusinessFunction</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e112 ">DYNAMICENUM</td>

            <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e115 ">Business function a visit schedule plan applies to, so the right plans and activities are offered to each rep.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e118 ">
              <ul>
                <li>Direct-sales</li>

                <li>Distributor</li>

                <li>Sales</li>

                <li>Service</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e106 ">ActionableList</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e109 ">ListStatus</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e112 ">DYNAMICENUM</td>

            <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e115 ">Current status of a target (actionable) list, indicating whether it is active, in draft, processing, or archived.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e118 ">
              <ul>
                <li>Active</li>

                <li>Processing</li>

                <li>Draft</li>

                <li>Archived</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e106 ">AssessmentIndicatorDefinition</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e109 ">MaximumDatePolicy</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e112 ">DYNAMICENUM</td>

            <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e115 ">Latest date a user may enter when answering a date-type survey question (such as no later than today).</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e118 ">
              <ul>
                <li>MaxDate</li>

                <li>NextYear</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e106 ">AssessmentIndicatorDefinition</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e109 ">MinimumDatePolicy</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e112 ">DYNAMICENUM</td>

            <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e115 ">Earliest date a user may enter when answering a date-type survey question (such as no earlier than today).</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e118 ">
              <ul>
                <li>MinDate</li>

                <li>Today</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e106 ">AssessmentTask</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e109 ">Category</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e112 ">DYNAMICENUM</td>

            <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e115 ">Category of a task carried out during a visit, such as a complaint, inquiry, order, or service.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e118 ">
              <ul>
                <li>Inquiry</li>

                <li>Order</li>

                <li>Asset Maintenance</li>

                <li>Placement</li>

                <li>Complaint</li>

                <li>Service</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e106 ">AssessmentTaskContentDocument</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e109 ">ContentArea</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e112 ">DYNAMICENUM</td>

            <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e115 ">The content area an attachment added during a visit is tagged with, used to classify the attachment.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e118 ">
              <ul>
                <li>MainAisle</li>

                <li>CashPoint</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e106 ">AssessmentTaskDefinition</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e109 ">BusinessFunction</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e112 ">DYNAMICENUM</td>

            <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e115 ">Business function a job template targets; when left empty the job is shown to all users.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e118 ">
              <ul>
                <li>Direct-sales</li>

                <li>Distributor</li>

                <li>Sales</li>

                <li>Service</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e106 ">AssessmentTaskDefinition</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e109 ">ReferencedApprovalStatus</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e112 ">DYNAMICENUM</td>

            <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e115 ">Task statuses that lock a Customer/Account Task read-only in the mobile app. When a task's status matches any selected value the record becomes non-editable; when left empty no status locks the task.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e118 ">
              <ul>
                <li>NotStarted</li>

                <li>InProgress</li>

                <li>Completed</li>

                <li>Skipped</li>

                <li>Incomplete</li>

                <li>Cancelled</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e106 ">AssessmentTaskDefinition</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e109 ">UserRoles</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e112 ">MULTIENUM (multi-select)</td>

            <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e115 ">User roles a job applies to; only users with a matching role see the job.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e118 ">
              <ul>
                <li>RetailUser</li>

                <li>SalesRep</li>

                <li>Supervisor</li>

                <li>TourUser</li>

                <li>HybridUser</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e106 ">Asset</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e109 ">Status</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e112 ">DYNAMICENUM</td>

            <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e115 ">Lifecycle status of a piece of equipment at the customer, from purchased through installed to obsolete.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e118 ">
              <ul>
                <li>Purchased</li>

                <li>Shipped</li>

                <li>Installed</li>

                <li>Registered</li>

                <li>Obsolete</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e106 ">Event</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e109 ">Type</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e112 ">DYNAMICENUM</td>

            <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e115 ">Type of a calendar entry in the agenda, such as a meeting or call.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e118 ">
              <ul>
                <li>Email</li>

                <li>Meeting</li>

                <li>Other</li>

                <li>Call</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e106 ">InternalOrgUnitUser</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e109 ">UserRole</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e112 ">MULTIENUM (multi-select)</td>

            <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e115 ">
              <p>Roles assigned to the mobile user, which control the features and data available to them.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The mobile user must be assigned the RetailUser role in order to use the mobile app.</div>
                </div>
              </div>
            </td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e118 ">
              <ul>
                <li>RetailUser</li>

                <li>SalesRep</li>

                <li>Supervisor</li>

                <li>TourUser</li>

                <li>HybridUser</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e106 ">MobileDeepLink</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e109 ">SchemeName</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e112 ">DYNAMICENUM</td>

            <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e115 ">URL scheme used to open an external or mobile link from within the app.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e118 ">
              <ul>
                <li>https</li>

                <li>sfanalytics</li>

                <li>salesforce1</li>

                <li>whatsapp</li>

                <li>ms-onedrive</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e106 ">Product2</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e109 ">Family</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e112 ">DYNAMICENUM</td>

            <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e115 ">Product family the product belongs to, shown on product overview and lookups.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e118 ">
              <ul>
                <li>None</li>

                <li>AssetType</li>

                <li>Commodity</li>

                <li>Empty</li>

                <li>Advertising</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e106 ">Promotion</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e109 ">Category</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e112 ">DYNAMICENUM</td>

            <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e115 ">Category of a promotion, such as advertising, personal selling, or sales promotion.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e118 ">
              <ul>
                <li>Advertising</li>

                <li>Personal Selling</li>

                <li>Sales Promotion</li>

                <li>Publicity</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e106 ">Task</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e109 ">Priority</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e112 ">DYNAMICENUM</td>

            <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e115 ">Priority of a to-do or notification, shown as a priority icon in the notification list.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e118 ">
              <ul>
                <li>High</li>

                <li>Normal (default)</li>

                <li>Low</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e106 ">Task</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e109 ">Status</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e112 ">DYNAMICENUM</td>

            <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e115 ">Status of a to-do or notification (such as not started, in progress, completed), shown as a check mark in the notification list.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e118 ">
              <ul>
                <li>Not Started (default)</li>

                <li>In Progress</li>

                <li>Completed</li>

                <li>Deferred</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e106 ">Task</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e109 ">Type</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e112 ">DYNAMICENUM</td>

            <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e115 ">Type of a to-do or notification, used to categorize it in the notification list.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e118 ">
              <ul>
                <li>Call</li>

                <li>Meeting</li>

                <li>Other</li>

                <li>UserTask</li>

                <li>UserNotification</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e106 ">UnitOfMeasure</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e109 ">Type</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e112 ">DYNAMICENUM</td>

            <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e115 ">Type of unit of measure for a product, such as consumer unit, sales unit, layer, or pallet.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e118 ">
              <ul>
                <li>ConsumerUnit</li>

                <li>SalesUnit</li>

                <li>Layer</li>

                <li>Pallet</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e106 ">UserTerritory2Association</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e109 ">RoleInTerritory2</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e112 ">DYNAMICENUM</td>

            <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e115 ">The user's role within an assigned territory, which controls the customers and activities they see.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e118 ">
              <ul>
                <li>Sales (default)</li>

                <li>Service</li>

                <li>CallCenter</li>

                <li>Consultant</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e106 ">Visit</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e109 ">ReasonCode</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e112 ">DYNAMICENUM</td>

            <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e115 ">Reason recorded for a visit or order line, such as the store being closed.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e118 ">
              <ul>
                <li>StoreClosed</li>

                <li>Unserviced</li>

                <li>TimeWindow</li>

                <li>NoManager</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e106 ">VisitSpec</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e109 ">MobileDisplayColorType</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e112 ">DYNAMICENUM</td>

            <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e115 ">Color (hex) used to display a visit type in the agenda.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e118 ">
              <ul>
                <li>EED2E0</li>

                <li>F7EBD9</li>

                <li>DDECD1</li>

                <li>D1DDEC</li>

                <li>6688BB</li>

                <li>EE9B38</li>

                <li>77AA99</li>

                <li>467596</li>

                <li>008899</li>

                <li>DD4411</li>

                <li>AA1133</li>

                <li>003344</li>

                <li>BBBB00</li>

                <li>551155</li>

                <li>FF7F50</li>

                <li>6495ED</li>

                <li>E9967A</li>

                <li>8FBC8F</li>

                <li>FFD700</li>

                <li>DAA520</li>

                <li>ADD8E6</li>

                <li>F08080</li>

                <li>FFA07A</li>

                <li>20B2AA</li>

                <li>87CEFA</li>

                <li>B0C4DE</li>

                <li>BC8F8F</li>

                <li>FA8072</li>

                <li>F4A460</li>

                <li>87CEEB</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e106 ">VisitSpec</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e109 ">UserRoles</td>

            <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e112 ">MULTIENUM (multi-select)</td>

            <td data-label="Summary" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e115 ">User roles a visit type applies to; only users with a matching role see that visit type.</td>

            <td data-label="Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d3098e118 ">
              <ul>
                <li>RetailUser</li>

                <li>SalesRep</li>

                <li>Supervisor</li>

                <li>TourUser</li>

                <li>HybridUser</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>