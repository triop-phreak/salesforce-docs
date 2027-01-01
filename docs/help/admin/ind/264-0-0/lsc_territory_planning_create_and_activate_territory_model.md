---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f072b8fc69625c848d0917641107550a0da0d5b23bd22fde5310d6004b16e39e
title: Create and Activate a Territory Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_territory_planning_create_and_activate_territory_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_territory_planning_create_and_activate_territory_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 273d3a99a8f373abb98e6f35641622740839235cfeb7abf568a1680537d88e09
description: Create the territory model and hierarchy that your planning alignment imports.
products:
  - Life Sciences
release: "264"
---
# Create and Activate a Territory Model

Create the territory model and hierarchy that your planning alignment imports.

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
              <p>Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences
                Cloud, the Life Sciences Customer Engagement managed package, and these add-on licenses.</p>
              <ul>
                <li>Life Sciences Cloud for Customer Engagement</li>

                <li>AnalyticsQueryServiceForSalesPlanning</li>

                <li>SalesPlanning</li>

                <li>SonicEmbeddedStoreBase</li>

              </ul>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d222114e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d222114e82 ">To set up territories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d222114e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. [Turn on Sales Territories](https://help.salesforce.com/s/articleView?id=sales.tm2_enable_tm2.htm&type=5&language=en_US), if it isn't already on.
2. [Create a territory model](https://help.salesforce.com/s/articleView?id=sales.tm2_create_terr_model.htm&type=5&language=en_US).
3. Create territories and build the hierarchy for the territory model. Give unique names for your territories. See [Create Territories](https://help.salesforce.com/s/articleView?id=sales.tm2_create_territory.htm&language=en_US).
4. [Activate the territory model](https://help.salesforce.com/s/articleView?id=sales.tm2_activate_territory_model.htm&type=5&language=en_US).

Capture the model ID from the activated model record or its URL. Also, make note of the model name for verification. These details are used later for configuring Sales Planning and scheduling the territory rules execution.