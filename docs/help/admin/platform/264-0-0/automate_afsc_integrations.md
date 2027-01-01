---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d214512bf4051621f4f088b742a6dd55da564ab340664c4bdf72266477b2229f
title: Integrations in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_integrations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_integrations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42cbe871caba9b082d2104d04bb7839810eb82ce6847b20560e406b6812ebb7d
description: Integrations connect Regrello to external systems and run automatically during workflow execution. Use integrations to send workflow data to an external system, get data from an API, or save files to cloud storage without any user interaction.
products:
  - Cross Cloud
release: "264"
---
# Integrations in Regrello

Integrations connect Regrello to external systems and run automatically during workflow execution. Use integrations to send workflow data to an external system, get data from an API, or save files to cloud storage without any user interaction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d12374e37">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12374e37 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## How Integrations Work

Workspace admins configure integrations from the Admin page and then blueprint builders add those integrations to blueprints as automation tasks. When a workflow reaches an automation task, Regrello runs the integration automatically by calling an API, saving a file, or exchanging data. Then Regrello passes the result forward to the next task.

Integrations run in the background and don't require users to act. All requests include automatic metadata headers that identify the originating workflow, stage, and task.

## Available Integrations

SharePoint

Save files from a workflow directly to a SharePoint folder. Regrello connects to SharePoint by using OAuth 2.0 via an Azure app registration. To set up, see [Set Up a SharePoint Integration in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_sharepoint_setup.htm&release=264.0.0&type=5 "Create a SharePoint integration in Regrello so you can access your SharePoint files.").

Custom HTTP

Call any HTTP API to send or get data during workflow execution. Supports GET, POST, PUT, PATCH, and DELETE methods, OAuth 2.0 and bearer token authentication, JSON and Form Data payloads, and jq syntax for response extraction. To set up, see [Custom HTTP Integrations in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_integrations_custom_http.htm&release=264.0.0&type=5 "With Custom HTTP integrations Regrello can call HTTP APIs to exchange data with external systems during workflow execution. Use them to send workflow data to an API, get data from an API for use in a workflow, or search external datasets based on workflow parameters.").

Bridget

Automate repetitive browser-based tasks in an external system when a suitable API isn't available or doesn't meet task requirements. To get started, see [Automate Browser-Based Tasks With Bridget](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bridget_overview.htm&release=264.0.0&type=5 "Use Bridget to repeat work in browser-based systems when an existing integration can't complete it.").

- **[Set Up a SharePoint Integration in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_sharepoint_setup.htm&release=264.0.0&type=5)**  
    Create a SharePoint integration in Regrello so you can access your SharePoint files.
- **[Custom HTTP Integrations in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_integrations_custom_http.htm&release=264.0.0&type=5)**  
    With Custom HTTP integrations Regrello can call HTTP APIs to exchange data with external systems during workflow execution. Use them to send workflow data to an API, get data from an API for use in a workflow, or search external datasets based on workflow parameters.
- **[Export Workflow Data with Export Jobs in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_jobs.htm&release=264.0.0&type=5)**  
    Send your Regrello workflow data to an external analytics destination on a recurring schedule, so you can report on it alongside the rest of your business data.

#### See Also

- [Data Sources in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_data_sources.htm&release=264.0.0&type=5 "Data sources are tables of structured reference data, such as supplier lists, customer catalogs, or parts databases. Admins import data sources into Regrello so users can look up and validate that data in workflows and tasks.")