---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49e4fdb1a161cc7937ca902447bdd6143db1dc5fe11e4b2e3dd24bca3dacaacc
title: Set Up the Multi-Touch Attribution App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_market_mta_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_market_mta_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf48e517658f9773bae8540166713930ae52a5dda2be3a3de89db376c52fff86
description: The Multi-Touch Attribution app provides an analysis of first-party marketing touchpoint data. Setting up the app involves ingesting first-party user-level data into the Granular Data Center and defining touchpoints, conversions, and attribution models. The fields that appear during setup are derived from Granular Data Centers. Changes to data must be done in the Granular Data Center.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Set Up the Multi-Touch Attribution App

The Multi-Touch Attribution app provides an analysis of first-party marketing touchpoint data. Setting up the app involves ingesting first-party user-level data into the Granular Data Center and defining touchpoints, conversions, and attribution models. The fields that appear during setup are derived from Granular Data Centers. Changes to data must be done in the Granular Data Center.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d70543e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d70543e38 ">To install Marketplace apps</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70543e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

To install the Multi-Touch Attribution app requires:

- Granular Data Center add-on enabled in your workspace
- First-party data ingested and harmonized in the Granular Data Center
- First-party data with user-level identifiers across multiple channels

1. Install the Multi-Touch Attribution app.
    1. In Marketing Cloud Intelligence, on the Marketplace tab, select **Apps**.
    2. Select the app, and click **Get it Now**.
        
        If the Granular Data Center isn’t enabled in your workspace, you can’t install this app. Contact a Marketing Cloud Intelligence representative for more information.
2. Define marketing touchpoints. A marketing touchpoint is the method used to reach an audience, for example, email or SMS. Define at least two touchpoints.
    1. Enter the touchpoint name, for example, Email.
    2. Select the Granular Data Center table that contains the email events for the touchpoint. For example, email\_touchpoint\_table.
    3. Select the column name that represents the user ID, for example, user\_ID.
    4. Select the column name that represents the time and date that the event occurred, for example, timestamp.
    5. Click **Save Touchpoint**. The touchpoint appears on the left side under Marketing Touchpoints.
    6. Define the next touchpoint using the same steps.
    7. When done, click **Next**.
3. Add breakdowns. Use a breakdown to segment data to provide broader insights. For example, break down by campaign or device. (This step is optional but highly recommended. If you don’t define breakdowns, some widgets remain blank on your pre-built dashboard.) To skip this step, click **Skip**.
    1. Click **Create New Breakdown**.
    2. Select the type.
    3. Select the value for each touchpoint.
    4. Click **Next**.
4. Define conversions. A conversion is the outcome of the touchpoint that you’re trying to optimize. You can add multiple conversion events in one app instance. For example, the user signed up for your community or an item was purchased.
    1. Enter the name of conversion, for example, purchase.
    2. Select the Granular Data Center table you want to connect to, for example, conversions\_table.
    3. Select the column name from the selected table that represents the user ID, for example, user\_ID.
    4. Select the column name that represents the date for the conversion, for example, purchase\_date.
    5. (Optional) If the conversion can be represented by revenue, enter a Key Performance Indicator for the conversion. If you’re not looking for insights of revenue, you don’t have to define a KPI. For example, you only want to expand your end-user numbers even if no purchases are made.
    6. Click **Save Event**. To add another conversion event, repeat the above steps. The conversion appears on the left side under Conversion Events.
    7. Click **Next**.
5. Add attribution models.
    
    An attribution model is a set of rules that determines how credits are assigned to touchpoints in a conversion path. Depending on the model, weights are assigned to the various events in the path. For example, this path: first Email, second SMS, and third Display. Four attribution models are available. You can also create a custom model to meet specific business needs.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">First Touch</td><td class="slds-cell-wrap">Gives 100% credit to the first touchpoint seen in the attribution lookback window.</td></tr><tr class=""><td class="slds-cell-wrap">Last Touch</td><td class="slds-cell-wrap">Gives 100% credit to the touchpoint occurring most recently before conversion.</td></tr><tr class=""><td class="slds-cell-wrap">Linear Touch</td><td class="slds-cell-wrap">Gives equal credit to every touchpoint seen leading up to a conversion.</td></tr><tr class=""><td class="slds-cell-wrap">Time Decay</td><td class="slds-cell-wrap">Goes according to an exponential decay with a custom half-life parameter. The default is 7 days. The weight of each channel depends on the amount of time that passed between the touchpoint initiation and the eventual conversion.</td></tr></tbody></table>
    
    1. Select the attribution models. A dashboard page is created for each attribution model that you choose.
    2. To determine the number of days from when a conversion occurred to count the marketing event, modify the Lookback Window. For example, you want to only include marketing events (such as emails) that were sent a maximum of 30 days before the conversion occurred.
6. To complete the installation, click **Install**.

Installing the Multi-Touch Attribution app creates a Liteconnect Data stream.