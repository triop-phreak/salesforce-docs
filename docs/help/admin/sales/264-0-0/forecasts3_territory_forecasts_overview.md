---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 342729d9a1cf13a6c8819471ea3f17d65af9bee412f6ab8da4d2300c6a186584
title: Territory Forecasts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_territory_forecasts_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_territory_forecasts_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e698d7cf2a4152ccaa8a7d9382e51e4fd8de56605b72f9aad2cc0122649eb4e
description: If your sales team uses Sales Territories, Salesforce Forecasting, and Lightning Experience, they can forecast by territory. Territory forecasts give your team a snapshot of how expected sales compare between territories. Want to know which territory has the most closed deals this month? Or which territory is lagging in software deals? Use territory forecasts to find out.
products:
  - Sales Cloud
release: "264"
---
# Territory Forecasts

If your sales team uses Sales Territories, Salesforce Forecasting, and Lightning Experience, they can forecast by territory. Territory forecasts give your team a snapshot of how expected sales compare between territories. Want to know which territory has the most closed deals this month? Or which territory is lagging in software deals? Use territory forecasts to find out.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Available in: <strong>Developer</strong> and <strong>Performance</strong> Editions and in
              <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales
            </p>
          </td>

        </tr>
      </tbody>
    </table>

When territory forecasts are enabled, the forecasts page shows the user the following.

- Forecast rollups based on the territories assigned to each opportunity
- Forecasts for the territories that the user is assigned to
- Territory forecasts shared to the user
- The opportunities included in territory forecasts, regardless of whether the opportunity owner is assigned to the territory

Users can also drill down to:

- Child territories’ forecasts.
- An individual rep’s forecasts for a territory if the territory doesn’t have a forecast manager.

Territory forecasts are based on your territory hierarchy, not your user role hierarchy, as other forecast types are. Users switch from role-based forecasts to territory-based forecasts by selecting a territory forecast type as a tab on the forecasts page.

In territory forecasts, an opportunity is rolled up into one territory forecast only. If you use opportunity splits in a team selling scenario, each split on the opportunity only rolls up to one territory.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_warning.png)

Warning Deleting or archiving a territory model deletes the related forecast data. We recommend running the opportunity territory assignment filter and taking screenshots of the forecasts page. You can also export forecasting data, or create a [snapshot](https://help.salesforce.com/s/articleView?id=analytics.data_defining_analytic_snap.htm&type=5&language=en_US) before deleting or archiving a territory model. When you activate another territory model, you must add a territory forecast type for it.

## Who Sees What in Territory Forecasts

- A territory’s forecast manager can view the forecasts for that territory. If the territory has other users assigned, those users can’t view that territory’s forecasts. Those users’ opportunities are rolled up into the territory’s forecasts and aren’t grouped by user.
- If a forecast manager is assigned, the territory’s opportunities roll up into the territory forecast, not the individual users’ forecasts. If no forecast manager is assigned, the opportunities are grouped based on the individual users within the territory.
- A “holdout” scenario occurs when a user owns an opportunity that’s assigned to a territory but the user isn’t assigned to the territory. For example, you own the Smith & Co. opportunity, and it’s assigned to your California territory, but you’re not assigned to the California territory. In this scenario, the opportunity list includes the opportunity, and the user appears in the forecasts grid but isn’t searchable.
- Forecast managers can share their forecasts with any Salesforce user at their company. When sharing, they specify whether a coworker can make adjustments or only view the shared forecasts. Forecast managers can’t share their summary view.
- Forecast users can see all their territory forecasts in the single-page summary view. The view shows forecasts for the top-level territories that users are assigned to in each branch of the territory hierarchy. Then users drill down to see their assigned child territories and the other child territories of the top-level territories. And if you’re using product family territory forecasts, summary view makes it easy to see how multiple territories’ forecasts roll up to a product family total.
    
    For example, let’s say your territory hierarchy has three branches: Canada, Mexico, and US. Canada and US have child territories. And every territory except Quebec has a forecast manager assigned, shown here in parentheses.
    
    - Canada (Amy)
        - Ontario (Amy)
        - Quebec (No forecast manager. Dan and Kim are assigned as reps.)
    - Mexico (Kim)
    - US (Dan)
        - CA (Amy)
            - LA (Kim)
            - SAC (Amy)
            - SF (Dan)
    
    With your territory hierarchy set up this way:
    
    - Amy sees forecasts for Canada and CA.
    - Dan sees forecasts for Quebec and US.
    - Kim sees forecasts for Quebec, Mexico, and LA.Then Amy and Dan can drill down to child territory forecasts. For example, Amy can get forecasts for Ontario and SAC. For Kim, no child territory forecasts are available.

#### See Also

- [Considerations for Managing Territory Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_territory_forecasts_management_considerations.htm&release=264.0.0&type=5 "Before changing your active territory model, review how territory forecast data and performance can be affected.")
- [Sales Territories Concepts](https://help.salesforce.com/s/articleView?id=sales.tm2_territory_mgmt_overview.htm&type=5&language=en_US)