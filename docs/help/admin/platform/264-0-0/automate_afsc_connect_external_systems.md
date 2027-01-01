---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e893f48471b417674a7cecf8792037e04475647d70f1d59adeb2c0dadb8dcb37
title: Connect to External Systems in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_connect_external_systems.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_connect_external_systems.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0267c9dcf114563ea08ea693cf8b0a1ba283f699b818e5f709a0d6e72f785f13
description: Connect Regrello to the external systems that your business uses. Bring in reference data for users to work with, or automate data exchange with other systems during workflow execution.
products:
  - Cross Cloud
release: "264"
---
# Connect to External Systems in Regrello

Connect Regrello to the external systems that your business uses. Bring in reference data for users to work with, or automate data exchange with other systems during workflow execution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d26102e37">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d26102e37 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Data Sources

A data source is a table of structured reference data that admins import into Regrello. For example, import a supplier list, customer catalog, or parts database. After you add a data source, blueprint builders can add it as a field. When a workflow runs, users see the data source as a searchable table and can select rows to validate information or share data with subsequent tasks.

Add data sources from the Admin page by using a CSV file or a REST API connection. To learn more, see [Data Sources in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_data_sources.htm&release=264.0.0&type=5 "Data sources are tables of structured reference data, such as supplier lists, customer catalogs, or parts databases. Admins import data sources into Regrello so users can look up and validate that data in workflows and tasks.").

## Integrations

Integrations connect Regrello to external systems and run automatically during workflow execution, no user interaction required. Use integrations to send workflow data to an external system, get data from an API, or save files to cloud storage.

Learn more in [Integrations in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_integrations.htm&release=264.0.0&type=5 "Integrations connect Regrello to external systems and run automatically during workflow execution. Use integrations to send workflow data to an external system, get data from an API, or save files to cloud storage without any user interaction.").

## Choosing Between Data Sources and Integrations

Use a **data source** when you want users to look up and select rows from a reference table as part of completing a task. For example, selecting a supplier from a list or validating a part number.

Use an **integration** when you want Regrello to exchange data with an external system automatically, without user interaction. For example, posting a workflow result to an external API when a stage completes or saving an uploaded document to SharePoint.

- **[Data Sources in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_data_sources.htm&release=264.0.0&type=5)**  
    Data sources are tables of structured reference data, such as supplier lists, customer catalogs, or parts databases. Admins import data sources into Regrello so users can look up and validate that data in workflows and tasks.
- **[Integrations in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_integrations.htm&release=264.0.0&type=5)**  
    Integrations connect Regrello to external systems and run automatically during workflow execution. Use integrations to send workflow data to an external system, get data from an API, or save files to cloud storage without any user interaction.