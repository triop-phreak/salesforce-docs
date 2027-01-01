---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99da2ae707410825916ed0ab9e3ff846d82adb3ade186bb4982aba75441c63c4
title: Run the Lead Generation App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_market_lead_gen_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_market_lead_gen_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d25f3ccfddc5f5359d93782cec588187c3733a96eed952d86d1db6dcda56d48
description: Use the Lead Generation app to see a complete view of lead generation data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Run the Lead Generation App

Use the Lead Generation app to see a complete view of lead generation data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8804e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8804e38 ">To run Marketplace apps</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8804e38 ">Admin, Power User, or Viewer</td>

          </tr>
        </tbody>
      </table>

1. In Marketing Cloud Intelligence, on the Marketplace tab, select **Apps**.
2. Click **Installed Solutions**, and then select the **Lead Generation** app.
3. Filter the page by lead status, lead source, and lead creation data.
4. Toggle between the two tabs: Lead Pipeline Overview and Lead to Opportunity.
5. In the **Lead Pipeline Overview**, monitor your lead generation data:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Leads Created QOQ</strong></td><td class="slds-cell-wrap">Compares the number of leads from last quarter to this quarter.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Leads Created MOM</strong></td><td class="slds-cell-wrap">Compares the number of leads from last month to this month.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Leads Created WOW</strong></td><td class="slds-cell-wrap">Compares the number of leads from last week to this week.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Lead Creation by Quarter</strong></td><td class="slds-cell-wrap">A detailed view of leads per quarter.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Lead Creation by Month</strong></td><td class="slds-cell-wrap">A detailed view of leads per month.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Lead Exploration Top 6</strong></td><td class="slds-cell-wrap">A list of the top 6 leads. To change the data, filter by lead source, status, and owner.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Lead Status Funnel</strong></td><td class="slds-cell-wrap">Shows the leads per status, according to how you defined the funnel statuses during setup. To view the lead names, click a status.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Lead Exploration</strong></td><td class="slds-cell-wrap">Shows all the leads broken down by different dimensions. For example, per month and per lead status. Clear any of the leads you don't want to view on the right-hand side of the graph.</td></tr></tbody></table>
6. In the **Lead to Opportunity** tab, review your conversions, and see how they performed during the **Leads to Sales Funnel**. See which channels provide faster conversions, and explore your Opportunities.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note To see this view, click **Convert Lead**. If you don’t use it, Salesforce can’t create a connection between a lead and opportunity.
    
    ![click Convert Lead to see Opportunities](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_market_leads_convert.png)
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Overall Leads Created</strong></td><td class="slds-cell-wrap">The total number of leads created in the account.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Leads Converted to Contact</strong></td><td class="slds-cell-wrap">The total number of leads converted into contacts.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Leads Converted to Opportunities</strong></td><td class="slds-cell-wrap">The total number of leads converted into opportunities.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Leads to Sales Funnel</strong></td><td class="slds-cell-wrap">All the leads that led to sales by channel. To view exact numbers and dates, click a channel.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Lead to Opportunity Cohort Analysis</strong></td><td class="slds-cell-wrap">A breakdown of Lead Creation Date or Lead Source divided into time periods.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Opportunity Exploration</strong></td><td class="slds-cell-wrap">All the opportunities broken down by different dimensions. For example, view lead creation quarters broken down by different opportunity stages.</td></tr></tbody></table>