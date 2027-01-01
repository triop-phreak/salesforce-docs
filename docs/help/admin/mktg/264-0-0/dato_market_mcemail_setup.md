---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d86c0338a57e9a5002e4074888ad21c65e7e8725f5beff7017281007edfb16e
title: Set Up the Salesforce Marketing Cloud Email App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_market_mcemail_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_market_mcemail_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee7c0849c49c68bc0ffc4cd000fec42e993d8d036a6456837a314e56ca17906d
description: The Salesforce Marketing Cloud Email app provides an analysis of Marketing Cloud Email Studio and Journey Builder data. Setting up the app involves connecting a Marketing Cloud account, configuring data sets, and setting goals.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Set Up the Salesforce Marketing Cloud Email App

The Salesforce Marketing Cloud Email app provides an analysis of Marketing Cloud Email Studio and Journey Builder data. Setting up the app involves connecting a Marketing Cloud account, configuring data sets, and setting goals.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d77858e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d77858e38 ">To install Marketplace apps</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77858e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

To install the Salesforce Marketing Cloud Email app, you need a Marketing Cloud username and password, and your Marketing Cloud account must have API access.

1. Install the Salesforce Marketing Cloud Email app.
    1. In Marketing Cloud Intelligence, on the Marketplace tab, select **Apps**.
    2. Select the app, and click **Get it Now**.
2. Connect your Marketing Cloud account.
    1. Select an existing account or create one.
    2. Click **Next**.
3. Configure your datasets.
    1. Select the Marketing Cloud datasets. Email is included by default, but it can’t be edited.
    2. Select the business units you want to grab data for.
    3. To display data at an hourly level rather than daily, select Include hourly breakdown. Turning this option on increases row count.
    4. To view a breakdown per domain, select Include domain breakdown.
    5. Click **Next**.
4. Set up goals to determine what qualifies as a positive result for each KPI according to your business logic. For example, if a good delivery rate in your organization is 90%, set the delivery rate to over 90% by entering a percentage or using the scroll bar.
5. To complete the installation, click **Done**.

Installing the Salesforce Marketing Cloud Email app creates these underlying entities.

- Data streams
- Goals - 4 goals are created based on the KPIs.
- Calculated dimensions
- Pivot table