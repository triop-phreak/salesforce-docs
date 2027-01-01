---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 571f320c2082e4c6e7f4fffa32dc27c43f39c492c13667629dd16cc8ca045b11
title: Manage and Report on Business-Specific Custom Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_custom_tags_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_tags_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fce81d633b19b69ea115f7c6a82e35ae5cf798f66349d45f1ee0cdcb2123a83
description: Track and optimize your consumption through your specific business lens. Custom consumption tags empower you to gain deeper, business-specific insights by creating and managing your own tags to track consumption based on unique categories, such as department and cost center.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Manage and Report on Business-Specific Custom Tags

Track and optimize your consumption through your specific business lens. Custom consumption tags empower you to gain deeper, business-specific insights by creating and managing your own tags to track consumption based on unique categories, such as department and cost center.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: Sandboxes</td></tr></tbody></table>

## What Are Custom Consumption Tags?

Consumption tags provide additional metadata alongside billing usage to enable further slicing and dicing of data for more advanced insights. Consumption tags can be standard, which Salesforce manages, and custom, which customers define.

With consumption tags, you can build reports that provide deep, business-specific insights for your consumption-based products with the goals of:

- Understand what drives your current usage.
- Identifying optimization opportunities.
- Facilitating internal chargebacks and cost attribution.
- Providing granular historical usage information as the basis for better budgeting and forecasting.

A custom tag consists of a tag group and a tag (value). The tag group represents a group of related tags, such as department, cost center, or project, just to name a few. A tag is a specific value (identifier) within a tag group. For example, for the tag group, Department, you’d likely have several tags, such as Sales, Marketing, Finance, and Engineering.

## What Cost Do I Incur with Custom Tags?

Consumption tagging is a no-cost feature when using its basic functionalities for creating custom tags, and viewing the predefined reports.

When using Digital Wallet, these functionalities don’t incur cost:

- Querying the Digital Wallet Consumption Insights data model object (DMO) and data lake objects (DLOs), including the TenantEnrichedUsageEvent DLO that supports custom tagging and reporting.
- Creating custom tags.
- Viewing Digital Wallet pre-built reports and dashboards, and using the base semantic data model (SDM) and extended SDM.
- Building your own reports using the Digital Wallet DLOs.

These scenarios aren’t cost-excluded:

- Building and querying your own DLOs, data model objects (DMOs), or SDMs that combine Digital Wallet data with other non-cost-excluded data objects.
- Modifying existing Digital Wallet objects can drive additional costs.

## Benefits and Key Use Cases

Consumption tags provide additional metadata alongside billing usage to enable further slicing and dicing of data for more advanced insights. They provide these key benefits.

 
| Benefit | Key Use Cases |
| --- | --- |
| Granular (enhanced) usage visibility | Gain a deeper, more detailed understanding of where and how consumption is occurring across your organization. |
| Accurate usage allocation | Precisely assign consumption costs to specific teams, projects, departments, or business units. |
| Better budgeting and forecasting | Use historical, tagged data to create more accurate budgets and forecast future consumption with greater confidence. |
| Identifying optimization opportunities: | Pinpoint high-cost areas or inefficient processes, so you can optimize resource usage and reduce waste. |
| Advanced reporting and analysis | Build powerful, customized Data 360 or Tableau Next reports and dashboards that align with your unique business structure and key performance indicators (KPIs). |
| Facilitating chargebacks | Simplify the process of internal chargebacks by having a clear, auditable trail of consumption allocated to different cost centers. |

## Define Your Tagging Strategy

Before you begin, formulate your tagging goals. Focus your strategy on addressing core business questions. Here are some examples to get you started.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d5026e242">Goal</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d5026e245">Description</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d5026e248">What Questions Are You Trying to Answer?</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Goal" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d5026e242 ">Cost attribution and chargebacks</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d5026e245 ">The primary use case is creating internal chargeback models and accurately
              attributing consumption to specific internal groups.</td>

            <td data-label="What Questions Are You Trying to Answer?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d5026e248 ">
              <p>Which department used the most credits last month?</p>
              <p style="margin-bottom:0;">How many credits did the
                Sales team use for Google Ads in California last quarter?"</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Goal" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d5026e242 ">ROI and optimization</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d5026e245 ">Determine usage cost per business use case to measure return on investment
              (ROI) and identify optimization opportunities.</td>

            <td data-label="What Questions Are You Trying to Answer?" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d5026e248 ">The Service Team recently launched a new project. How did this project affect
              credit usage?</td>

          </tr>
        </tbody>
      </table>

After you understand what information you want to capture, you can determine your tag groups and their associated tags. You can then determine to which resources you want to apply the tags to track the associated consumption data.

## Assign Permissions

If you’re a Salesforce admin, you have full access to manage and create consumption tags. Assign one of the Consumption Tags system permissions to non-admin users based on their roles in your organization.

You can assign these system permissions using your preferred method. However, if you don’t want to assign the permission to every user with the same profile, you can create a permission set for each Custom Tagging permission. Permission sets provide more flexibility and control over who you’re providing access to.

![An example of how to create a permission set for each custom tagging system permission. It shows how to search and find the permission by indicating Consumption Tags in the permission set search bar.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-ct-perms.png)

See Salesforce Help: [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&release=264.0.0&type=5 "To access Digital Wallet and its features, users require a combination of user permissions, permission sets, and licenses. To access Digital Wallet, you must have a Data 360 license and not a Customer Data Platform (CDP) license.") for details.

## Install the Consumption Tagging App

The Consumption Tagging app contains the required metadata and objects (DLOs and SDMs) for consumption tags and the Tableau Next assets for the Consumption Analytics dashboard. You can create and manage custom tags without installing the app. However, the app is required to create Data 360 reports or Tableau Next visualizations based on your custom tags. See Salesforce Help: [Install the Consumption Tagging App](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_tagging_app_install.htm&release=264.0.0&type=5 "The Consumption Tagging app contains the required metadata and objects (data lake objects and semantic data models) for consumption tags and the Tableau Next assets for the Consumption Analytics dashboard. This Tableau Next dashboard uses billing data and standard consumption tags to provide you with granular insights, interactive visualizations, and usage forecasts.").

We recommend that you don’t delete, remove, or edit the Consumption Insights Extended Semantic Data Model (SDM).

## Supported Data 360 Usage Types

To view supported and unsupported Data 360 usage types for custom tagging, see Salesforce Help: [Data 360 Reportable Resource References](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_resource_references.htm&language=en_US&type=5).

## Supported Agentforce Usage Types

Supported Agentforce resources for custom tagging:

  
| Billing Category | Root Resource Type | Resource Type |
| --- | --- | --- |
| Standard Actions | BotDefinition | GenAiFunctionDefinition |
| Custom Actions | BotDefinition | GenAiFunctionDefinition |
| Standard Voice Action | BotDefinition | GenAiFunctionDefinition |
| Custom Voice Action | BotDefinition | GenAiFunctionDefinition |
| Starter Prompts | BotDefinition | GenAiPromptTemplate |
| Standard Prompts | BotDefinition | GenAiPromptTemplate |
| Basic Prompts | BotDefinition | GenAiPromptTemplate |
| Advanced Prompts | BotDefinition | GenAiPromptTemplate |

Custom tagging supports only custom and overridden prompt templates when assigning tags to the GenAiPromptTemplate resource type.

- **[Configure and Manage Custom Consumption Tags](https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_tags_manage.htm&release=264.0.0&type=5)**  
    After you determine your tagging strategy, you’re ready to begin creating custom tags and assigning them to resources.
- **[How Usage Events Are Tagged](https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_tags_usage_events.htm&release=264.0.0&type=5)**  
    When a resource that you’ve tagged is running and generating usage, the resulting usage events are automatically stamped in the background with the custom tags that you applied to that resource, approximately every 24 hours.
- **[Objects Used for Custom Consumption Tags](https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_tags_objects.htm&release=264.0.0&type=5)**  
    Digital Wallet creates and populates these objects. Some of these objects are installed as part of Digital Wallet, while others are installed as part of the Consumption Tagging app. You can access these objects in Data 360 in the Data Lake Objects, Data Model Objects, and Semantic Layer tabs.
- **[Build a Data 360 Report Based on Your Custom Tags](https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_tags_dcr.htm&release=264.0.0&type=5)**  
    After you have your tags defined and have assigned them to resources, you’re ready to build a report. For example, if you create a tag group called Department and assign the tag Marketing to a data stream, a new calculated field called Department is created in the extended semantic data model (SDM). You can then start building reports using this field, such as to see consumption by Department.

#### See Also

- [_Salesforce Help_: Flex Credits Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&language=en_US)
- [_Salesforce Help_: Data Cloud License Billing and Limits](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_license.htm&language=en_US)
- [_Salesforce Help_: Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&language=en_US)
- [_Salesforce Help_: Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US)
- [_Salesforce Help_: Data 360 Reports and Dashboards](https://help.salesforce.com/s/articleView?id=data.datacloud_reports_dashboards_overview.htm&language=en_US)
- [_Salesforce Help_: Create Visualizations and Dashboards in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create.htm&language=en_US)