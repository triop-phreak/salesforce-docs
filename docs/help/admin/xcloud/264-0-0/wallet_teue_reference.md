---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5cb822c024722176b714a47c114b25c8754bf8a2e0f80d895934f6be029ea369
title: TenantEnrichedUsageEvent Data Lake Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_teue_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_teue_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 516adf172cbeca91e8417be8662a495c7a9ad7d68224439ee8c1b10e12461963
description: The TenantEnrichedUsageEvent Data Lake Object (DLO) is an enriched version of the TenantBillingUsageEvent DLO, specifically created and optimzed for consumption reporting. In addition to capturing raw usage data, it contains standard consumption tags that provide metadata alongside billing usage to enable further slicing and dicing for more advanced insights. This DLO fuels the data provided in the Digital Wallet out-the-box-reports and dashboards, and enables you to build your own custom reports. And best of all, you can create reports directly from it, and you don’t incur any costs when building a report based on it.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# TenantEnrichedUsageEvent Data Lake Object

The TenantEnrichedUsageEvent Data Lake Object (DLO) is an enriched version of the TenantBillingUsageEvent DLO, specifically created and optimzed for consumption reporting. In addition to capturing raw usage data, it contains standard consumption tags that provide metadata alongside billing usage to enable further slicing and dicing for more advanced insights. This DLO fuels the data provided in the Digital Wallet out-the-box-reports and dashboards, and enables you to build your own custom reports. And best of all, you can create reports directly from it, and you don’t incur any costs when building a report based on it.

The TenantEnrichedUsageEvent DLO can be copied to a sandbox during the creation or cloning process. However, you view consumption data only in a production org on the Digital Wallet Consumption Cards tab.

## Quick Start: Build a Report Based on this DLO

Here are some key scenarios for building a report, along with the fundamental report building blocks.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d11029e54">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d11029e57">Filters</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d11029e60">X-Axis</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d11029e63">Y-Axis</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e54 ">Consumption by agent</td>

            <td data-label="Filters" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e57 ">
              <p>Root Resource Type equals BotDefinition</p>
              <p>Root Resource ID Or Api Name not equal to
                ""</p>
              <p>Dataspace</p>
              <p style="margin-bottom:0;">Entitlement Org ID</p>
            </td>

            <td data-label="X-Axis" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e60 ">Sum of Units Consumed</td>

            <td data-label="Y-Axis" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e63 ">Root Resource ID Or API Name</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e54 ">Flex credits consumption by action</td>

            <td data-label="Filters" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e57 ">
              <p>Resource Type equals GenAiFunctionDefinition</p>
              <p>Resource ID Or Api Name not equal to
                ""</p>
              <p>Dataspace</p>
              <p style="margin-bottom:0;">Entitlement Org ID</p>
            </td>

            <td data-label="X-Axis" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e60 ">Sum of Units Consumed</td>

            <td data-label="Y-Axis" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e63 ">Resource ID Or API Name</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e54 ">Consumption by feature</td>

            <td data-label="Filters" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e57 ">
              <p>Feature Developer Name not equal to ""</p>
              <p>Dataspace</p>
              <p style="margin-bottom:0;">Entitlement Org
                ID</p>
            </td>

            <td data-label="X-Axis" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e60 ">Sum of Units Consumed</td>

            <td data-label="Y-Axis" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e63 ">Feature Developer Name</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e54 ">Consumption by usage type</td>

            <td data-label="Filters" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e57 ">
              <p>Usage Type Developer Name not equal to DataCloud_Storage,
                DataCloud_RealTimeProfiles</p>
              <p>Dataspace</p>
              <p style="margin-bottom:0;">Entitlement Org ID</p>
            </td>

            <td data-label="X-Axis" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e60 ">Sum of Units Consumed</td>

            <td data-label="Y-Axis" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e63 ">Usage Type Developer Name</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e54 ">Consumption by sources</td>

            <td data-label="Filters" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e57 ">
              <p>Resource ID Or Api Name not equal to ""</p>
              <p>Dataspace</p>
              <p style="margin-bottom:0;">Entitlement Org
                ID</p>
            </td>

            <td data-label="X-Axis" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e60 ">Sum of Units Consumed</td>

            <td data-label="Y-Axis" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e63 ">Resource ID Or API Name</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e54 ">Consumption by Generative AI prompts</td>

            <td data-label="Filters" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e57 ">
              <p>Resource Type equals GenAiPromptTemplate</p>
              <p style="margin-bottom:0;">Feature Developer Name not equal to
                ""</p>
            </td>

            <td data-label="X-Axis" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e60 ">Sum of Units Consumed</td>

            <td data-label="Y-Axis" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e63 ">Resource ID Or API Name</td>

          </tr>
        </tbody>
      </table>

See [Get Actionable Insights with Standard Consumption Tags](https://help.salesforce.com/s/articleView?id=xcloud.wallet_usage_tags_overview.htm&release=264.0.0&type=5 "Consumption tags are a framework that provides enhanced transparency into your consumption-based products. Digital Wallet provides a set of standard consumption tags, which are additional metadata alongside the standard billing metrics. These tags provide more granular data that enables you to uncover deeper insights into usage patterns. Reports built with standard consumption tags provide visual representations of what agents, usage types, features, and sources (to name a few) are driving consumption and help you determine where you want to further invest.") for information about our pre-defined dashboard and reports.

## Recommended Fields for Reports

When building a report, these recommended fields include the important information to help you slice and dice your usage across your consumption-based products and features.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d11029e226">Field</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d11029e229">Developer (API) Name</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d11029e232">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d11029e235">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e226 ">Card Definition Developer Name</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e229 ">carddefinitiondevelopername__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e232 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e235 ">The developer (API) name for the consumption card that tracks the usage type. This
              name can be different from the display name. For example, PlatformServicesCard is the
              developer name for the Data Service Credits consumption card.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e226 ">Card Name</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e229 ">cardname__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e232 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e235 ">The display name for the consumption card in the Digital Wallet Consumption Cards tab.
              The display name can be different from the developer (API) name of the consumption
              card.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e226 ">Entitlement Org Id</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e229 ">entitlementorgid__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e232 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e235 ">The 18-digit ID of the org that holds the entitlements from which the reported usage
              is drawn.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e226 ">Event Time</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e229 ">eventtime__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e232 ">DateTime</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e235 ">Time when the event occurred.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e226 ">Feature Developer Name</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e229 ">featuredevelopername__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e232 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e235 ">The developer name (API) for the feature associated with this usage.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e226 ">Is Billable</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e229 ">isbillable__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e232 ">Boolean</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e235 ">Indicates whether the usage event is billable (<code>true</code> or
              <code>null</code>), or non-billable (<code>false</code>). Non-billable usage
              includes activity that doesn’t incur direct charges. The reason for the non-billable usage
              is explained by the Billing Status Code.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e226 ">Resource ID Or API Name</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e229 ">resourceidorapiname__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e232 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e235 ">
              <p>The unique ID or API name used to identify the resource related to the usage
                event.</p>
              <p style="margin-bottom:0;">This field is included in the consumption tags data that's shared when you opt in
                to data sharing in Digital Wallet setup.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e226 ">Resource Type</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e229 ">resourcetype__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e232 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e235 ">The object associated with the resource.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e226 ">Units Consumed</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e229 ">unitsconsumed__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e232 ">Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e235 ">Amount of entitlement consumed, for example, credits or storage (GB).</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e226 ">Usage Reporting Org Id</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e229 ">usagereportingorgid__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e232 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e235 ">The 18-digit ID of the org that triggered the usage being billed.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e226 ">Usage Type Developer Name</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e229 ">usagetypedevelopername__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e232 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e235 ">A globally unique developer name identifying a usage type, which can have subtypes for
              further classification purposes.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e226 ">Usage Subtype 0</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e229 ">usagesubtype0__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e232 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e235 ">Usage Subtype 0 further classifies the usage type.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e226 ">Usage Subtype 1</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e229 ">usagesubtype1__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e232 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e235 ">Usage Subtype 1 further classifies Usage Subtype 0.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e226 ">Usage Subtype 2</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e229 ">usagesubtype2__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e232 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e235 ">Usage Subtype 2 further classifies Usage Subtype 1.</td>

          </tr>
        </tbody>
      </table>

## Optional Fields for Reports

Add these additional fields to your reports based on your specific requirements and goals.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d11029e494">Field</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d11029e497">Developer (API) Name</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d11029e500">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d11029e503">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e494 ">Additional Info</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e497 ">additionalinfo__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e500 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e503 ">A JSON field with key-value pairs that enable you to track and attribute consumption
              based on product-specific attributes for usage events.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e494 ">Billing Status Code</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e497 ">billingstatuscode__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e500 ">Enum</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e503 ">The code for the billing status when usage isn’t billed. This code is related to Is
              Billable. This value is <code>null</code> when the usage is billed.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e494 ">Correlation Identifier</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e497 ">correlationidentifier__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e500 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e503 ">A unique identifier that links related billing usage events.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e494 ">ID</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e497 ">id__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e500 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e503 ">The unique identifier (primary key) for the DLO.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e494 ">Multiplier</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e497 ">multiplier__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e500 ">Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e503 ">The multiplier used for the combination of usage types and subtypes. Most consumption
              cards have a corresponding rate card that includes all mulitpliers and how they are used to
              calculate usage based for each usage type.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e494 ">Multiplier Tier</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e497 ">multipliertier__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e500 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e503 ">For volume-based multipliers, it indicates the multiplier tier used. For non-tiered
              multipliers, this value is null.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e494 ">Tenant Billing Usage Event Id</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e497 ">tenantbillingusageeventid__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e500 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e503 ">The ID (foreign key) for the original usage event captured in the
              TenantBillingUsageEvent DLO.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e494 ">Tenant Usage Type Multiplier Id</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e497 ">tenantusagetypemultiplierid__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e500 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e503 ">The ID (foreign key) of the multiplier that was used to calculate the units consumed
              for the original usage event. The TenantUsageTypeMultiplier DLO determines the multiplier to
              use when calculating hourly consumption.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e494 ">Raw Usage</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e497 ">usagevalue__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e500 ">Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e503 ">The amount of raw usage for a usage event before multipliers are applied.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e494 ">Resource Tags</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e497 ">resourcetags__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e500 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e503 ">
              <p>Custom consumption tags that are assigned to a resource related to a usage
                event.</p>
              <p style="margin-bottom:0;">This field is included in the consumption tags data that's shared when you opt in
                to data sharing in Digital Wallet setup.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e494 ">Root Resource Tags</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e497 ">rootresourcetags__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e500 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e503 ">
              <p>Custom consumption tags that are assigned to a root resource related to a usage event.
              </p>
              <p style="margin-bottom:0;">This field is included in the consumption tags data that's shared when you opt in to
                data sharing in Digital Wallet setup.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e494 ">Root Resource Id or Api Name</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e497 ">rootresourceidorapiname__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e500 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e503 ">
              <p>The ID or API name for the resource that generated the usage.</p>
              <p style="margin-bottom:0;">This field is included
                in the consumption tags data that's shared when you opt in to data sharing in Digital
                Wallet setup.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e494 ">Root Resource Type</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e497 ">rootresourcetype__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e500 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e503 ">The object type for the root resource.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e494 ">Unit</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e497 ">unit__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e500 ">Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e503 ">The unit used for the consumption calculation, for example, per 1 million rows
              processed. See the rate card for details.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e494 ">Usage Business Env Type</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e497 ">usagebusinessenvtype__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e500 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e503 ">The environment type of customer org that triggered the usage: Production, Sandbox, or
              Scratch.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e494 ">User ID</td>

            <td data-label="Developer (API) Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e497 ">userid__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e500 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d11029e503 ">Salesforce user identifier (005 prefix) for the user associated with the Agentforce
              standard or custom action consumption. This field is populated only for Employee Users using
              an Agentforce Employee Agent (authenticated internal employees interacting with
              internal-facing agents).</td>

          </tr>
        </tbody>
      </table>

## For Internal Use Only Fields

These fields are for Salesforce internal use only. We don’t recommend including them when building a report.

  
| Field | Developer (API) Name | Data Type |
| --- | --- | --- |
| Additional Info Schema | additionalinfoschema\_\_c | Text |
| Internal Organization | InternalOrganization\_\_c | Text |
| KQ\_id | KQ\_id\_\_c | Text |
| Processed Time | processedtime\_\_c | DateTime |
| Replay Id | replayid\_\_c | Text |

#### See Also

- [Share Consumption Tags for Enhanced Support](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_tags_sharing.htm&release=264.0.0&type=5 "Share your consumption tags data to receive enhanced support and maximize your Salesforce investment. By default, your Digital Wallet consumption tags are private. You can opt to share this data to unlock enhanced support, tailored recommendations, and strategic guidance based on your specific usage patterns.")
- [Create a Report on Usage by User ID](https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_report_userid.htm&release=264.0.0&type=5 "Build a Data 360 report that uses the User ID field to see which individual users are driving Agentforce credit consumption in your org. Because you build this report directly on the TenantEnrichedUsageEvent data lake object (DLO), you don't incur costs.")