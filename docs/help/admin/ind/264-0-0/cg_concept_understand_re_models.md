---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 839f8b0b30bba2815c5d81dbcfcc3590c05137f4a9f16c9dbd9aa1e5047a9462
title: Understand Retail Execution Data Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_understand_re_models.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_understand_re_models.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc0a6c13d52aee7ad41e0e5d778edbd927b6e914a8bdc47f42077b7877415639
description: Understand the various data models for Retail Execution, which documentation applies to you, and how to plan a migration to the newest model.
products:
  - Consumer Goods
release: "264"
---
# Understand Retail Execution Data Models

Understand the various data models for Retail Execution, which documentation applies to you, and how to plan a migration to the newest model.

Retail Execution in Consumer Goods Cloud runs on one of three data models. The Consumer Goods Cloud Enhanced Platform Data Model is the newest model. It's built on the core Salesforce platform, with no managed package to install.

Your org's data model determines the objects, features, and APIs available to you, and which documentation applies.

If you're starting a new implementation, use the Consumer Goods Cloud Enhanced Platform Data Model. The Base Model and Enhanced Model (managed package) are older models for Retail Execution, but remain supported for existing users.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note The Enhanced Model and the Enhanced Platform Data Model share very similar names. Wherever you see the word "platform", it means the new, on-core model.

## Data Model Comparison

This table compares the Retail Execution data models.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:27.27272727272727%">
          <col style="width:13.636363636363635%">
          <col style="width:27.27272727272727%">
          <col style="width:31.818181818181813%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110750e59">Data Model Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110750e62">Year Introduced</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110750e65">Built On</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110750e68">Related Documentation</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Data Model Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d110750e59 ">Consumer Goods Cloud Base Model</td>

            <td data-label="Year Introduced" class="slds-cell-wrap" style="vertical-align:top;" headers="d110750e62 ">2019</td>

            <td data-label="Built On" class="slds-cell-wrap" style="vertical-align:top;" headers="d110750e65 ">Standard Salesforce objects (older model that uses the Retail Store
              object)</td>

            <td data-label="Related Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d110750e68 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.retail_concept_admin_setupre.htm&amp;release=264.0.0&amp;type=5" title="To prepare your org and set up Retail Execution for Base model, follow these steps in order. Complete these steps before you can start working with Retail Execution.">Set Up Your Org for
                    Retail Execution (Base Model)</a></li>

                <li><a href="https://developer.salesforce.com/docs/industries/retail-api/guide/retail-get-started-with-cg.html" target="_blank">Consumer Goods Cloud Developer Guide (Base Model)</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Model Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d110750e59 ">Consumer Goods Cloud Enhanced Model (Managed Package)</td>

            <td data-label="Year Introduced" class="slds-cell-wrap" style="vertical-align:top;" headers="d110750e62 ">2022</td>

            <td data-label="Built On" class="slds-cell-wrap" style="vertical-align:top;" headers="d110750e65 ">Managed package with namespaced objects</td>

            <td data-label="Related Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d110750e68 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_work_with_managed_packages.htm&amp;release=264.0.0&amp;type=5" title="With the Consumer Goods managed package, you can use advanced features of retail execution, such as manage territories, maintain master data, use advanced business process, and use the Consumer Goods offline mobile app.">Set
                    Up Your Org for the Consumer Goods Cloud Enhanced Model</a></li>

                <li><a href="https://developer.salesforce.com/docs/industries/retail-api/guide/retail-get-started-with-cg.html" target="_blank">Consumer Goods Cloud Developer Guide (Enhanced Model)</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Model Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d110750e59 ">
              <p>Consumer Goods Cloud Enhanced Platform Data Model</p>
              <p style="margin-bottom:0;">(part of the Consumer Goods
                move to the core Salesforce platform)</p>
            </td>

            <td data-label="Year Introduced" class="slds-cell-wrap" style="vertical-align:top;" headers="d110750e62 ">2026</td>

            <td data-label="Built On" class="slds-cell-wrap" style="vertical-align:top;" headers="d110750e65 ">
              <p>Standard Salesforce objects</p>
              <p style="margin-bottom:0;">(newer model that uses the Account object)</p>
            </td>

            <td data-label="Related Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d110750e68 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.cgre_retail_execution_for_consumer_goods.htm&amp;language=en_US" target="_blank">Retail Execution for Consumer Goods</a></li>

                <li><a href="https://developer.salesforce.com/docs/industries/retail-execution-platform/overview" target="_blank">Consumer Goods Cloud Developer Guide</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Mobile Experience Support

Consumer Goods Cloud supports two mobile apps: the standard Salesforce mobile app and the Consumer Goods Cloud offline mobile app.

The offline mobile app has two user interfaces, Classic UI and Adaptive UI. Admins choose which one your company and each of its teams use. Both UIs run in the same app, so there's no separate app to install.

This table shows which mobile experiences work out of the box with each data model.

   
| Data Model Name | Salesforce Mobile App | Offline Mobile App (Classic UI) | Offline Mobile App (Adaptive UI) |
| --- | --- | --- | --- |
| Consumer Goods Cloud Base Model | Supported out of the box | Requires custom implementation | Requires custom implementation |
| Consumer Goods Cloud Enhanced Model (Managed Package) | Requires custom implementation | Supported out of the box | Supported out of the box for the merchandiser role on tablets only |
| Consumer Goods Cloud Enhanced Platform Data Model | Requires custom implementation | Supported out of the box | Supported out of the box for the merchandiser role on tablets only |

To learn how Classic UI and Adaptive UI work together, see [Classic UI and Adaptive UI in the Consumer Goods Cloud Mobile App](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_classic_and_adaptive_ui.htm&language=en_US).

## Plan Your Migration to the Enhanced Platform Data Model

To move to the Consumer Goods Cloud Enhanced Platform Data Model, migrate your data and customizations from your current model.

Migration complexity depends on:

- Your current data model
- Your level of customization
- Your data volume and complexity
- The features you rely on

For assistance, consider working with a certified Salesforce partner. To find a migration partner, browse available Consumer Goods consultants on the [AgentExchange](https://appexchange.salesforce.com/consulting?industryExpertise=consumer).

For information on how managed package objects and fields map to the Consumer Goods Cloud Enhanced Platform Data Model, see [Object and Attribute Mapping](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/cg_object_attribute_mapping.html).

## Which Retail Execution Model Am I Using?

Your data model depends on what's installed or provisioned in your org. If you aren't sure which model your company uses, try these checks.

Enhanced Model (Managed Package)

From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**. Look for a package with the `cgcloud` namespace.

Base Model

From Setup, in the Quick Find box, enter Retail Execution. Select **Retail Execution Settings** and check that Retail Execution is turned on. Then, in the Quick Find box, enter Installed Packages, and check that no package with the `cgcloud` namespace appears in the list of installed packages.

Enhanced Platform Data Model

From Setup, in the Quick Find box, enter Company Information, and then select **Company Information**. Scroll to the Permission Set Licenses related list and look for Retail Execution Foundation. If you don't see this permission set license listed, click **Go to list** to see the full list.

- **[Understand Consumer Goods Cloud Base Model](https://help.salesforce.com/s/articleView?id=ind.cg_concept_understand_basemodel.htm&release=264.0.0&type=5)**  
    Understand the high-level workflow of setting up and using the capabilities of retail execution available in the Consumer Goods Cloud Base Model.
- **[Understand Consumer Goods Cloud Enhanced Model](https://help.salesforce.com/s/articleView?id=ind.cg_concept_understand_enhancedmodel.htm&release=264.0.0&type=5)**  
    The Consumer Goods Cloud Enhanced Model adds advanced retail execution capabilities, including managed packages, multi-market management, penny perfect pricing, and the offline mobile app. Use this guide to set up each capability in order.
- **[Consumer Goods Cloud Enhanced Model](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_consumer_goods_enhanced_data_model.htm&release=264.0.0&type=5)**  
    Learn about the objects and relationships within the Consumer Goods Cloud Enhanced Model that supports advanced assortments, promotions, daily reports, and territory management.