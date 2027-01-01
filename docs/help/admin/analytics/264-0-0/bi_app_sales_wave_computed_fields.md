---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1437e960ec8821c008d40b2153da5f60034c082f10de86685a9c79712d9eebc
title: Sales Analytics Calculated Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_sales_wave_computed_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_wave_computed_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8210e2982b40d1c33c4a8d27484dae594696378ee147724e52eeb1a7a992a4f7
description: Sales Analytics adds custom fields computed from your Salesforce data to app dataset. The table lists the fields in alphabetical order and shows how they are computed and the dataset that include them.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Sales Analytics Calculated Fields

Sales Analytics adds custom fields computed from your Salesforce data to app dataset. The table lists the fields in alphabetical order and shows how they are computed and the dataset that include them.

\* - Indicates that dataset can’t be part of your app, depending on your configuration wizard selections.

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22739e44">Field Label</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22739e47">Field API Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22739e50">Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22739e53">Computation</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22739e56">Datasets</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">Amount_isUpdated</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">Amount_isUpdated</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">Boolean</td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">If the opportunity history record is an amount update: 1. Otherwise: 0</td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">Pipeline Trending</td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">CloseDate_isUpdated</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">CloseDate_isUpdated</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">Boolean</td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">If the opportunity history record is a close date: 1. Otherwise: 0</td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">Pipeline Trending</td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">Days Overdue</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">DaysOverdue</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">Number</td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">If activity is overdue, the number of days the activity is overdue</td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">Activities</td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">Days Past Due</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">DaysPastDue</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">Number</td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">For open opportunities where close date is in the past: Date dataflow last run -
            Close date</td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">
            <p dir="ltr">Opportunities</p>
            <p dir="ltr">Pipeline Trending</p>
            <p dir="ltr">Activities</p>
            <p dir="ltr">Oppty Products *</p>
            <p dir="ltr">Product Schedules *</p>
            <p style="margin-bottom:0;" dir="ltr">Opportunity Splits *</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">Days Since Last Activity</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">DaysSinceLastActivity</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">
            <p style="margin-bottom:0;" dir="ltr">Number</p>
          </td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">Either Date that dataflow is run, Date opportunity last modified, or Date
            dataflow last run (whichever is earlier) - Date of last activity for the
            opportunity</td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">
            <p dir="ltr">Opportunities</p>
            <p dir="ltr">Pipeline Trending</p>
            <p dir="ltr">Activities</p>
            <p dir="ltr">Oppty Products *</p>
            <p dir="ltr">Product Schedules *</p>
            <p style="margin-bottom:0;" dir="ltr">Opportunity Splits *</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">Discount_Percent</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">Discount_Percent</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">Number</td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">1 - { (Product amount field selected in wizard) / (ListPrice * Quantity)
            }</td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">Oppty Products</td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">IsLastUpdate</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">IsLastUpdate</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">Boolean</td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">If the opportunity history record is the last update for the opportunity: True.
            Otherwise: False</td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">Pipeline Trending</td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">hasOpportunity</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">hasOpportunity</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">Boolean</td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">If the user or account has ever owned an opportunity: True. Otherwise:
            False</td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">
            <p dir="ltr">Users</p>
            <p style="margin-bottom:0;" dir="ltr">Accounts</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">IsLastStageUpdate</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">IsLastStageUpdate</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">Boolean</td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">If this is the last stage change in opportunity history: 1. Otherwise: 0 </td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">Pipeline Trending</td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">IsLost</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">IsLost</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">Text</td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">If opportunity was lost: Yes. Otherwise: No </td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">
            <p dir="ltr">Opportunities</p>
            <p dir="ltr">Pipeline Trending</p>
            <p dir="ltr">Activities</p>
            <p dir="ltr">Oppty Products *</p>
            <p dir="ltr">Product Schedules *</p>
            <p style="margin-bottom:0;" dir="ltr">Opportunity Splits *</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">IsOverdue</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">IsOverdue</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">Boolean</td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">If activity date is past due: True. Otherwise: False</td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">Activities</td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">IsPulled</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">IsPulled</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">Boolean</td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">
            <p dir="ltr">If close date is changed to an earlier date: 1. Otherwise: 0</p>
            <p style="margin-bottom:0;" dir="ltr">Note: Sum of this field on an opportunity results in the number of times
              a close date was pulled in.</p>
          </td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">
            <p dir="ltr">Opportunities</p>
            <p dir="ltr">Pipeline Trending</p>
            <p dir="ltr">Activities</p>
            <p dir="ltr">Oppty Products *</p>
            <p dir="ltr">Product Schedules *</p>
            <p style="margin-bottom:0;" dir="ltr">Opportunity Splits *</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">IsPushed or </td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">IsPushed</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">Boolean</td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">
            <p dir="ltr">If close date is changed to a date in the future: 1. Otherwise: 0</p>
            <p style="margin-bottom:0;" dir="ltr">Note: Sum of this field on an opportunity results in the opportunities
              push count.</p>
          </td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">
            <p dir="ltr">Opportunities</p>
            <p dir="ltr">Pipeline Trending</p>
            <p dir="ltr">Activities</p>
            <p dir="ltr">Oppty Products *</p>
            <p dir="ltr">Product Schedules *</p>
            <p style="margin-bottom:0;" dir="ltr">Opportunity Splits *</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">Lead Age in Days</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">LeadAge</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">Number</td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">For nonconverted leads: Date the dataflow runs - Lead created date. For converted
            leads: Lead conversion date - Lead created date</td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">Leads</td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">Neglected</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">Neglected</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">Boolean</td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">If Days Since Last Activity (calculated field above) is &gt; 60: True. Otherwise:
            False</td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">
            <p dir="ltr">Opportunities</p>
            <p dir="ltr">Pipeline Trending</p>
            <p dir="ltr">Activities</p>
            <p dir="ltr">Oppty Products *</p>
            <p dir="ltr">Product Schedules *</p>
            <p style="margin-bottom:0;" dir="ltr">Opportunity Splits *</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">OpenClosedWonLost</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">OpenClosedWonLost</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">Text</td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">If opportunity is open: Open. If opportunity is won (any won stage): Closed Won.
            If opportunity is lost (any lost stage): Lost</td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">
            <p dir="ltr">Opportunities</p>
            <p dir="ltr">Pipeline Trending</p>
            <p dir="ltr">Activities</p>
            <p dir="ltr">Oppty Products *</p>
            <p dir="ltr">Product Schedules *</p>
            <p style="margin-bottom:0;" dir="ltr">Opportunity Splits *</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">Opportunity Age</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">OpportunityAge</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">Number</td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">For closed opportunities: Close date - Created date. For open opportunities: Date
            dataflow last run - Created date</td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">
            <p dir="ltr">Opportunities</p>
            <p dir="ltr">Pipeline Trending</p>
            <p dir="ltr">Activities</p>
            <p dir="ltr">Oppty Products *</p>
            <p dir="ltr">Product Schedules *</p>
            <p style="margin-bottom:0;" dir="ltr">Opportunity Splits *</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">Opportunity Owner or UniqueUserName</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">UniqueUserName</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">Text</td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">For users with same first and last name, duplicates include Salesforce username
            in parentheses</td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">All datasets</td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">Owner or Queue Name</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">UserOrQueueName</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">Text</td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">Combines lead owners that are either users or queue</td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">Leads</td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">Owner Type</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">OwnerType</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">Text</td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">Designates whether lead is owned by a user (value: User) or a queue (value:
            Queue)</td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">Leads</td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">Past Due</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">IsPastDue</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">Boolean</td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">For open opportunity with close date in the past: True. Otherwise: False</td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">
            <p dir="ltr">Opportunities</p>
            <p dir="ltr">Pipeline Trending</p>
            <p dir="ltr">Activities</p>
            <p dir="ltr">Oppty Products *</p>
            <p dir="ltr">Product Schedules *</p>
            <p style="margin-bottom:0;" dir="ltr">Opportunity Splits *</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">Pushed</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">Pushed</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">Boolean</td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">
            <p dir="ltr">If opportunity has been pushed at least once: True.</p>
            <p style="margin-bottom:0;" dir="ltr">Otherwise: False</p>
          </td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">
            <p dir="ltr">Opportunities</p>
            <p dir="ltr">Pipeline Trending</p>
            <p dir="ltr">Activities</p>
            <p dir="ltr">Oppty Products *</p>
            <p dir="ltr">Product Schedules *</p>
            <p style="margin-bottom:0;" dir="ltr">Opportunity Splits *</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">Total Opportunity Age</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">OpportunityAge</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">Number</td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">For open opportunities converted from leads: Dataflow run date - Lead created
            date. For closed opportunities converted from leads: Opportunity close date - Lead
            created date</td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">Leads</td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">Stage_isUpdated</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">Stage_isUpdated</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">Boolean</td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">If the opportunity history record is a stage: 1. Otherwise 0</td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">
            <p style="margin-bottom:0;" dir="ltr">Pipeline Trending</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">Time in Stage</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">Duration_Seconds</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">Number</td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">
            <p dir="ltr">Duration of opportunity in current stage</p>
            <p style="margin-bottom:0;" dir="ltr">Note: Pipeline Trending uses this calculation for all stages in history
              for a single opportunity.</p>
          </td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">
            <p dir="ltr">Opportunities</p>
            <p dir="ltr">Pipeline Trending</p>
            <p dir="ltr">Activities</p>
            <p dir="ltr">Oppty Products *</p>
            <p dir="ltr">Product Schedules *</p>
            <p style="margin-bottom:0;" dir="ltr">Opportunity Splits *</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">ValidToDate</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">ValidToDate</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">Number</td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">Date to which any opportunity history record was valid before changing to the
            next value</td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">Pipeline Trending</td>

        </tr>
        <tr class="">
          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e44 ">ValidFromDate</td>

          <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e47 ">ValidFromDate</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e50 ">Date</td>

          <td data-label="Computation" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e53 ">Date when history record is created</td>

          <td data-label="Datasets" class="slds-cell-wrap" style="vertical-align:top;" headers="d22739e56 ">Pipeline Trending</td>

        </tr>
      </tbody>
    </table>