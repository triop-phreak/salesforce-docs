---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6dd530ff8efc144eafb51a834fd314815baf86a6538b7fe9528d0b2d393a2b39
title: Considerations for Adding Customer Lookup to Displays
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/custom_sync_integrate_customer_lookup_to_display_card_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.custom_sync_integrate_customer_lookup_to_display_card_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21af6a77b5a632ce2730300df0beceb7bdcf0dd9a661282b21b05584544c4884
description: Configure a lookup control in Visual Studio Code based Modeler to show the current Displays account and a button to launch a wizard to select a different account on the Consumer Goods offline mobile app. Add an event handler in process flow to launch the wizard for the sales rep to select a customer.
products:
  - Consumer Goods
release: "264"
---
# Considerations for Adding Customer Lookup to Displays

Configure a lookup control in Visual Studio Code based Modeler to show the current Displays account and a button to launch a wizard to select a different account on the Consumer Goods offline mobile app. Add an event handler in process flow to launch the wizard for the sales rep to select a customer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

When a sales rep opens a customer list for a display record in the Consumer Goods offline mobile app, the app triggers a series of the backend processes.

![The backend processes that occur when a sales rep taps a button on the Consumer Goods offline mobile app to open the customer lookup list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/custom_modeler_sync_add_customer_lookup_workflow.png)

## Sync

This process syncs the Account database column to the Consumer Goods offline mobile app.

## Model

The model creates a new database column for the Account and references the column in the business object.

## View

The new lookup control in Displays creates the UI for the customer list. The Event Handler calls the existing wizard process in the `MyDisplay_DisplayDetailsProcess.processflow.xml` process contract to select a customer.