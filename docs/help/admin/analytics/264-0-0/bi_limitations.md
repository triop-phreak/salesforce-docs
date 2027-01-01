---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c2ad7e6df3159741054b2b3bf8d4149dc4da5f3fbc66e65e9d82aa306d02bce
title: CRM Analytics Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efabefa7984047c5f4175991df0fdd257f1cf9a1c6384a1256af9986af1b1f8f
description: CRM Analytics differs from other Salesforce features in some ways.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# CRM Analytics Limitations

CRM Analytics differs from other Salesforce features in some ways.

## Update Schedule

All customers receive CRM Analytics updates on the same schedule, regardless of instance.

## Localization and Internationalization

CRM Analytics is localized with these exceptions.

- You can’t use right-to-left languages, such as Arabic and Hebrew.
- A subset of error messages is available only in English.
- The mobile iOS app includes only English versions of sample datasets and dashboards.

CRM Analytics provides internationalization support with these exceptions.

- To see translated labels, set both the locale and language.
- Data within datasets isn’t modified for localization or internationalization.
- Each dataset can have a single locale specified in the metadata. The metadata locale isn’t overridden by individual user locale settings. All users see the same date, time, and number formats and dimension names, regardless of their locale and language settings.
- Search in filters isn’t case-sensitive.
- Multiple currencies aren’t supported. When CRM Analytics extracts your default currency, it uses that currency for monetary values and doesn’t convert to another currency.

## Field-Level Security

Field-level security isn’t available for external data that is uploaded via files. Field-level security implemented in the original database or Salesforce object isn’t preserved when the data is loaded into a CRM Analytics dataset.

Set Salesforce field-level security to enable the CRM Analytics Integration User to see all fields used in your app—default fields and any fields selected in the configuration wizard. Integration users run the dataflow. If they don’t have appropriate field-level security permissions, the dataflow fails.

## Sharing Limitations

You can share a CRM Analytics folder or app with up to 1,000 users, roles, and public groups combined.

## SAQL Query Limitations

The `timeseries` function requires a CRM Analytics Platform license.

## Lenses Limitations

You can't filter or group by the hour, minute, or second components of a date field.

You can’t filter on values containing HTML-encoded text.

Because dates are sorted lexicographically, changing the date format also changes the sort order.

## Embedded CRM Analytics Dashboards

Limitations for embedded CRM Analytics dashboards are covered in [Embed Dashboards Everywhere](https://help.salesforce.com/s/articleView?id=analytics.bi_embed.htm&type=5&language=en_US).

## CRM Analytics in Experience Cloud Sites

Limitations for CRM Analytics within Experience Cloud are covered in [Share CRM Analytics in Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=analytics.bi_app_communities.htm&type=5&language=en_US) .

## CRM Analytics on Mobile Devices

To view CRM Analytics on a mobile device, connect to Salesforce using the native CRM Analytics mobile app for Android or iOS. For limitations of the CRM Analytics mobile apps, refer to the See Also links at the end of this page.

Outside of the native CRM Analytics mobile app, the only supported mobile device access to CRM Analytics is via Lightning app pages viewed in the Salesforce mobile app. Embedded CRM Analytics dashboards accessed via mobile browsers aren't supported.

Limitations for the Wave Dashboard component in a Lightning app page in the Salesforce mobile app are covered in [View Embedded Dashboards on Mobile Devices](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_mobile.htm&type=5&language=en_US) .

## CRM Analytics Smart Dashboard and App Templates

Using the SAQL `timeseries` feature in the Time Series smart dashboard template requires a CRM Analytics Platform license.

Limitations for most CRM Analytics app templates are covered in the Help topic for each template.

## Sales Analytics Limitations

These limitations apply to Sales Analytics.

- Sales Analytics Data Requirements:
    
    Sales Cloud data must meet these requirements for Sales Analytics dashboards to function correctly.
    
    - Use standard sales objects.
    - Have at least one event and one task connected with an opportunity.
    - Enable history tracking for Amount, Stage, and CloseDate fields on the Opportunities object.
    - Cases must be connected to Accounts if you choose to import Cases data to Sales Analytics using the configuration wizard.
    - There are two requirements if you choose to import Leads data to Sales Analytics using the configuration wizard.
        - At least one lead must be converted to an opportunity.
        - The lead must be connected to an account.
    - There are two requirements if you choose to import Campaigns data to Sales Analytics using the configuration wizard.
        - At least one opportunity must be connected to a campaign.
        - At least one campaign member must be connected to a campaign.
    - There are two requirements if you choose to import opportunity record types to Sales Analytics using the configuration wizard.
        - At least one opportunity record type must be defined.
        - The opportunity record type must be connected to at least one opportunity.
- Sales Analytics Support for Salesforce Objects and Fields:
    
    Sales Analytics supports all Salesforce standard and custom objects and data. To add custom objects or fields not included when you created the app, update the Sales Analytics dataflow. See [Design Datasets with Dataflows and the Dataset Builder](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_design_datasets_with_dataflows_and_builder.htm&type=5&language=en_US).
    
    When you create the app, it includes only a predefined set of objects and fields. Sales Analytics creates a dataflow that exposes selected fields from these standard Salesforce objects:
    
    - Accounts
    - Users
    - Roles
    - Opportunities
    - Products (Opportunities line item)
    - Tasks
    - Events
    
    The fields provided are determined by the answers that you provide when you create the app using the built-in configuration wizard.
    
    Sales Analytics supports standard and custom fields on standard Sales Cloud objects. The fields provided are determined by the answers that you provide when you create the app using the built-in configuration wizard.
- Sales Analytics Support for External Data
    
    Sales Analytics doesn’t support external data sources, [except a CSV file](https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_wave_update_dataset.htm&release=264.0.0&type=5 "Sales Analytics gives you a choice for how to include your team’s quotas depending on whether you use the Salesforce Forecasting feature to store quotas data.") that contains quota data at the user level. Importing other external data requires an extra license. See your Salesforce representative for details.
    
    To include data about quotas in Sales Analytics, upload a CSV file with the details. Sales Cloud Einstein customers who use Sales Analytics must use Salesforce Forecasting to see quota data. You can’t edit the quota dataset. See [Forecasting and Quotas Data in Sales Analytics](https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_wave_update_dataset.htm&release=264.0.0&type=5 "Sales Analytics gives you a choice for how to include your team’s quotas depending on whether you use the Salesforce Forecasting feature to store quotas data.").
- Other Contractual Sales Analytics Considerations:
    
    The Sales Analytics Apps license doesn’t support using CRM Analytics platform bulk actions or Apex steps. This limitation is contractual, not technical. The licensee agrees to strictly monitor its use of CRM Analytics platform features.
- Sales Analytics Limitations for Sales Cloud Einstein and CRM Analytics Growth or Plus (Platform) Customers:
    
    Sales Analytics is available through these licenses.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143660e295">&nbsp;</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143660e296">Standalone</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143660e298">Sales Cloud Einstein</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143660e300">CRM Analytics Growth or Plus</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e295 ">Data sources</td>
                <td data-label="Standalone" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e296 ">Salesforce data and CSV file for quotas
                  data (see Sales Analytics Support for External
                  Data)</td>
                <td data-label="Sales Cloud Einstein" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e298 ">Salesforce data</td>
                <td data-label="CRM Analytics Growth or Plus" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e300 ">Salesforce and external data</td>
              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e295 ">Object support</td>
                <td data-label="Standalone" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e296 ">Standard and custom objects</td>
                <td data-label="Sales Cloud Einstein" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e298 ">Standard objects</td>
                <td data-label="CRM Analytics Growth or Plus" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e300 ">Standard and custom objects</td>
              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e295 ">Data volume</td>
                <td data-label="Standalone" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e296 ">25 million rows</td>
                <td data-label="Sales Cloud Einstein" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e298 ">25 million rows</td>
                <td data-label="CRM Analytics Growth or Plus" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e300 ">
                  <ul>
                    <li>CRM Analytics Plus: 10 billion rows</li>
                    <li>CRM Analytics Growth: 100 million rows</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e295 ">Can customize existing
                  dashboards?</td>
                <td data-label="Standalone" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e296 ">Yes</td>
                <td data-label="Sales Cloud Einstein" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e298 ">Yes</td>
                <td data-label="CRM Analytics Growth or Plus" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e300 ">Yes</td>
              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e295 ">Can create dashboards?</td>
                <td data-label="Standalone" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e296 ">Yes</td>
                <td data-label="Sales Cloud Einstein" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e298 ">No</td>
                <td data-label="CRM Analytics Growth or Plus" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e300 ">Yes</td>
              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e295 ">Can customize existing
                  datasets?</td>
                <td data-label="Standalone" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e296 ">Yes</td>
                <td data-label="Sales Cloud Einstein" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e298 ">No</td>
                <td data-label="CRM Analytics Growth or Plus" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e300 ">Yes</td>
              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e295 ">Can create datasets?</td>
                <td data-label="Standalone" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e296 ">Yes (using standard Salesforce objects and
                  up to 10 custom objects)</td>
                <td data-label="Sales Cloud Einstein" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e298 ">No</td>
                <td data-label="CRM Analytics Growth or Plus" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e300 ">Yes</td>
              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e295 ">Can create custom CRM Analytics
                  apps?</td>
                <td data-label="Standalone" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e296 ">No</td>
                <td data-label="Sales Cloud Einstein" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e298 ">No</td>
                <td data-label="CRM Analytics Growth or Plus" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e300 ">Yes</td>
              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e295 ">Supports Einstein Discovery and
                  Experience Cloud integration?</td>
                <td data-label="Standalone" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e296 ">No</td>
                <td data-label="Sales Cloud Einstein" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e298 ">No</td>
                <td data-label="CRM Analytics Growth or Plus" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e300 ">Yes</td>
              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e295 ">Supports bulk actions and Apex
                  steps?</td>
                <td data-label="Standalone" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e296 ">No</td>
                <td data-label="Sales Cloud Einstein" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e298 ">No</td>
                <td data-label="CRM Analytics Growth or Plus" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e300 ">Yes</td>
              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e295 ">Supports Sales Cloud Einstein
                  AI?</td>
                <td data-label="Standalone" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e296 ">No</td>
                <td data-label="Sales Cloud Einstein" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e298 ">Yes</td>
                <td data-label="CRM Analytics Growth or Plus" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e300 ">No</td>
              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e295 ">Supports Salesforce Inbox?</td>
                <td data-label="Standalone" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e296 ">No</td>
                <td data-label="Sales Cloud Einstein" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e298 ">Yes</td>
                <td data-label="CRM Analytics Growth or Plus" class="slds-cell-wrap" style="vertical-align:top;" headers="d143660e300 ">No</td>
              </tr>
            </tbody>
          </table>

## Service Analytics Limitations

These limitations apply to Service Analytics.

- Service Analytics Data Requirements:
    
    Service Cloud data must include at least one each of the following for Service Analytics dashboards to function correctly.
    
    - Events
    - Tasks
    - Closed cases
    - Published articles attached to a case or an opportunity
    
    It also requires that your org has at least one contact ID associated with a case.
    
    Custom formula fields on the Cases object must exist or be created for the SLA missed (text) and FCR (Boolean) fields.
- Service Analytics Support for Salesforce Objects and Fields:
    
    Service Analytics supports all Salesforce standard and custom objects and data. When you first create the app by default it includes only a predefined set of objects and fields. The app creates a dataflow that exposes selected fields from these Salesforce objects.
    
    - Account
    - Cases
    - Contact
    - User
    - UserRole
    - Task
    
    Service Analytics also uses fields from these options depending on the answers you select in the configuration wizard.
    
    - Customer satisfaction (CSAT)
    - Knowledge
    - Business hours
    - Case history
    - Case record types
    - Queues
    - Opportunities
    - Opportunity record types
    - Events
    - Telephony
    - Chat
    - Omni-Channel
    
    Service Analytics supports standard and custom fields on standard Salesforce objects. The fields provided are determined by the answers you provide when you create the app using the built-in configuration wizard.
    
    Service Analytics limits custom objects support to no more than 10 custom objects for each org that implements Service Analytics. This limitation is contractual, not technical.
    
    To add custom objects or extra fields not included when you first create the app, you must update the Service Analytics dataflow. For details, see [Design Datasets with Dataflows and the Dataset Builder](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_design_datasets_with_dataflows_and_builder.htm&type=5&language=en_US).
- More Service Analytics Limitations:
    
    Service Analytics doesn’t support external data sources or registering new datasets from the app-generated dataflow.
    
    Including CSAT score in dashboards or dataflows is optional. The app configuration wizard lets you associate CSAT from a custom case field or Custom Object related to the Cases object.
    
    You must manually add security predicates or other dataset filters to the app dataflow.
    
    The app doesn't support multi-hierarchy (team and manager) when you create it. You can manually add that functionality.
    
    The Knowledge Usage dashboard reports on a single Article Type, which you select when you use the configuration wizard.

## Adoption Analytics Limitations

These limitations apply to Adoption Analytics.

- Datasets created for the app count against row limits for your CRM Analytics license.
- Includes only CRM Analytics logs. For any Salesforce logs, use Event Monitoring.
- The first time you use Adoption Analytics, it can take 24 hours for data to collect in event logs before it can be registered in the app’s datasets and dashboard.
- Salesforce stores event log data for 30 days.
- CRM Analytics stores event log data in a dataset for up to 365 days, which counts against your license’s row limit.

## Client Segmentation App Limitations

Using the Client Segmentation App is covered by a restricted use license created for Financial Services Cloud customers. Using the Client Segmentation App is limited to:

- Salesforce data only
- Standard and custom objects
- 10 million rows of data

For access to additional CRM Analytics capabilities, purchase a CRM Analytics Growth, CRM Analytics Plus, or Einstein Predictions license.

## Government Cloud Limitations

Only Government Cloud users can create recipes with Data Prep Classic. All other users, including those using Government Cloud Plus, must use Data Prep to create a recipe.

## Marketing Cloud Engagement Limitations

Data sync for the JourneyActivity object isn’t supported. To bring in data from the JourneyActivity object, you can query the JourneyActivity view and add that data into a data extension. You can then import the data extension into CRM Analytics and sync it. If the JourneyActivity object contains a large amount of data, create multiple data extensions for import into CRM Analytics. For more information, see [Salesforce Data Extensions in Marketing Cloud Connect](https://help.salesforce.com/s/articleView?id=mktg.mc_co_salesforce_data_extensions.htm&type=5&language=en_US).

#### See Also

- [Tradeoffs and Limitations of Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_considerations.htm&type=5&language=en_US)
- [Limitations of CRM Analytics on iPhone and iPad](https://help.salesforce.com/s/articleView?id=analytics.bi_mobile_limits_ios_help.htm&type=5&language=en_US)
- [Limitations of CRM Analytics on Android Devices](https://help.salesforce.com/s/articleView?id=analytics.bi_mobile_limits_android_help.htm&type=5&language=en_US)