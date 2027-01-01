---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46a2f4d6e399fc428bb0ea8994dd210575d0d8bf6a2176fa9c4b3c3b5d8480e9
title: Create a Custom Attribution Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_analytics_attrib_config_custom_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_attrib_config_custom_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30cd9b6a0ec3d8c6b5696694838951594d695e23d374b20d9d65835d04de5743
description: Instead of using the predefined attribution configurations, you can create your own custom attribution configurations using first-or last-touch models to better meet your needs. These custom configurations can help you evaluate how well your personalization decisions or strategies are working. By defining your own engagement signals and metrics, you can configure a two- to four-stage funnel stage configuration to track customer journeys from initial impression to conversion.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Create a Custom Attribution Configuration

Instead of using the predefined attribution configurations, you can create your own custom attribution configurations using first-or last-touch models to better meet your needs. These custom configurations can help you evaluate how well your personalization decisions or strategies are working. By defining your own engagement signals and metrics, you can configure a two- to four-stage funnel stage configuration to track customer journeys from initial impression to conversion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27699e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27699e38 ">To configure a custom attribution configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27699e38 ">Personalization Intelligence User</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, search for and select **Attributions**.
2. Click **New**.
3. Select the data space where you want to create and use the attribution model.
4. Select the identity resolution ruleset that you want to use for the attribution model.
    
    For data model objects that don’t require the use of an identity resolution ruleset, like the Individual object, you can choose the **No IR Ruleset** option.
5. Specify a name for the attribution model.
6. Click **Next**.
7. Define the parameters that you want to use for this attribution configuration.
    1. Select either a **First Touch** or **Last Touch** attribution model type.
        
         
        | Option | Description |
        | --- | --- |
        | First Touch | Multiple qualifying engagements for a desired business conversion are resolved by assigning the first engagement 100% of the value. ‌For example, if an individual purchases a product that was recommended three different times within the attribution window, the first engagement (view or impression) receives 100% of the value for that purchase. |
        | Last Touch | Multiple qualifying engagements for a desired business conversion are resolved by assigning the last engagement 100% of the value. For example, if an individual purchases a product that was recommended three different times within the attribution window, the last engagement (view or impression) receives 100% of the value for that purchase. |
    2. Select an attribution window to use for this model.
8. Click **Next**.
9. Define at least 2 funnel stages that map an individual’s personalization journey. You can define up to 4 stages.
    1. Select an engagement signal to use for the funnel stage. An engagement signal defines an engagement action that an individual can take during the personalization journey. For more information about engagement signals, see [Engagement Signals and Engagement Signal Metrics](https://help.salesforce.com/s/articleView?id=mktg.persnl_engagement_signals.htm&language=en_US).
        
        For an engagement signal to be eligible for use in a funnel stage, it must have an active relationship with the Personalization Log DMO.
    2. For Stages 2 through 4, select whether you want to enable **Content Match**. Content matching links item attribution from one funnel stage to the previous stage. For example, if you enable content matching for an add-to-cart stage, attribution occurs only if the item added to the cart is the same item engaged with in the previous stage. If content matching is disabled for the add-to-cart stage, attribution occurs if any item is added to the cart, even if the item wasn’t engaged with before.
    3. Move any metrics that you want to report on from the **Available Metrics** pane to the **Selected Metrics** pane.
10. To save a draft of the new attribution configuration without enabling it, click **Save Draft**. You can enable a draft attribution model at any time.
11. To save and enable the new attribution model, click **Save & Enable**.
12. Create the Personalization Point output data model objects (DMOs) that you want to use when gathering attribution data. The attribution model uses two separate data model objects when gathering data‌. When creating these DMOs, make sure to name them differently.
    
     
    | Data Model Object | Description |
    | --- | --- |
    | Personalization Point Output DMO | This DMO gathers personalisation point-specific attribution data. |
    | Personalization Point Content Output DMO | This DMO gathers content-specific attribution data. |

#### See Also

- [Types of Salesforce Personalization Analytics](https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_types.htm&release=264.0.0&type=5 "The Salesforce Personalization Intelligence app provides two types of analytics‌ — ‌Personalization pipeline intelligence and Personalization attribution intelligence.")
- [View Attribution Intelligence for Active Attribution Configurations](https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_attrib_config_view.htm&release=264.0.0&type=5 "You can view analytics for active attribution configurations using the attribution intelligence dashboard. Attribution intelligence provides analytics for all personalization points and all associated content.")
- [Using the Personalization Attribution Intelligence Dashboard](https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_pers_attrib_intelligence_using.htm&release=264.0.0&type=5 "Use Attribution Intelligence dashboards in Salesforce Personalization to view funnel stage conversions related to a specific attribution model and analytic totals for each stage.")
- [Salesforce Personalization Data Model Objects](https://help.salesforce.com/s/articleView?id=mktg.persnl_basics_dmos.htm&release=264.0.0&type=5 "The Salesforce Personalization data model subject area includes multiple data model objects (DMOs) that store personalization decision activities.")