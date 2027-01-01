---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb9b58236dc9ac924803f83b731850d5e4e70a88fdcb6e76793197f2dd583887
title: Consumption Forecasting for Media
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_consumption_forecasting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_consumption_forecasting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce7a2d1a6f957eb788c99c62f50a49dff566cf032e8b8e0bfd89f387b8062e95
description: Consumption Forecasting enables sales teams to predict revenue for future periods based on the actual revenue from past and ongoing advertisement campaign opportunities. For example, the revenue realized for opportunity product schedules can drive the forecasts. Admins can set up Consumption Forecasting to work with either the standard fiscal year or custom fiscal years, such as ones modeled on the broadcast calendar. Based on the sales team's requirements, the admin can configure different forecast types and leverage Data 360 to generate forecasts using information from external billing systems.
products:
  - Media
release: "264"
---
# Consumption Forecasting for Media

Consumption Forecasting enables sales teams to predict revenue for future periods based on the actual revenue from past and ongoing advertisement campaign opportunities. For example, the revenue realized for opportunity product schedules can drive the forecasts. Admins can set up Consumption Forecasting to work with either the standard fiscal year or custom fiscal years, such as ones modeled on the broadcast calendar. Based on the sales team's requirements, the admin can configure different forecast types and leverage Data 360 to generate forecasts using information from external billing systems.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Sales Cloud</td></tr></tbody></table>

## Learn about Fiscal Year and Consumption Forecasting

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109435e66">Resource</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109435e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d109435e66 "><a href="https://help.salesforce.com/s/articleView?id=xcloud.admin_about_cfy.htm&amp;language=en_US" target="_blank">Define Your Fiscal Year</a></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d109435e69 ">Learn how to set up custom fiscals years that map to the fiscal calendar of
              your company.</td>

          </tr>
          <tr class="">
            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d109435e66 "><a href="https://help.salesforce.com/s/articleView?id=sales.sales_forecasts_consump_setup_intro.htm&amp;language=en_US" target="_blank">Set Up Consumption Forecasting</a></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d109435e69 ">
              <p>Learn how to set up Consumption Forecasting to:</p>
              <ul>
                <li>Give sales team members access to Consumption Forecasting</li>

                <li>Bring consumption data from external systems using <span>Data 360</span></li>

                <li>Create consumption-based forecast types</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d109435e66 "><a href="https://help.salesforce.com/s/articleView?id=sales.forecasts3_defining_forecasts_range.htm&amp;language=en_US" target="_blank">Define a Default Forecast Date Range</a></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d109435e69 ">Learn how to set up custom periods for which forecasts are displayed to the
              sales team.</td>

          </tr>
        </tbody>
      </table>

## Broadcast Calendar-Based Custom Fiscal Year

Here's how a publisher can use the 3-3-3-4 custom fiscal year template to configure a fiscal calendar based on the 2025 broadcast calendar:

![Custom fiscal year for 2025 broadcast calendar.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/consumption_forecasting_fiscal_year.png)

After the custom fiscal year for 2025 broadcast calendar is configured, here's how the first two quarters look like:

![Custom fiscal year for 2025 broadcast calendar.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/consumption_forecasting_fiscal_year_period.png)

## Forecasts Based on Delivered Advertisement Campaigns

Here's how a sales rep can review their forecasts based on their committed orders from the first month of the 2025 broadcast calendar:

![Example forecasts for a month.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/consumption_forecasting_example.png)