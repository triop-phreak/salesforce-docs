---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 151b2afed13be69788e39f91556a6c52d981c7fa46a8545972b9a9b6e627c747
title: Resolve Excess Salesforce Data Events in Journey Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_data_entry_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_data_entry_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb162b4ece21688f1cb2f47e5fae06f8e54a7e98dfc746e98ab44e442a0de755
description: Actions in Sales and Service Cloud, such as creating or updating an object record that injects a contact into a journey, count toward your total Salesforce data event limits.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Resolve Excess Salesforce Data Events in Journey Builder

Actions in Sales and Service Cloud, such as creating or updating an object record that injects a contact into a journey, count toward your total Salesforce data event limits.

Salesforce data event uses [Flows](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit.htm&language=en_US), [Process Builder](https://help.salesforce.com/s/articleView?id=platform.process_limits.htm&language=en_US), [Apex](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apexgov.htm), [Platform Events](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_event_extras.htm), and [SOAP APIs](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_apicalls.htm). Therefore, Salesforce Data Events are subject to all [Apex Governor Limits](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm). Adding Journey Builder events or your own processes or flows into the save order of an object can expose or exceed limits within your org.

A warning appears when your total enterprise count is 50 or more events, even if a single business unit’s count is less than 50. Ignoring this warning can impact other business units and fail to inject contacts into journeys. Work with your Sales or Service Cloud admins to review [Core Debug Logs](https://help.salesforce.com/s/articleView?id=000382222&type=1&language=en_US).

Sales and Service Cloud admin steps:

1. Go to **Setup** | **Process Automation** | **Flows**.
2. Click the flow label for the object that needs attention.
3. Under Toolbox, click **Manager** and click **Apex Action** to view more details.
    
    The count displayed includes journeys in your business unit. However, the limit count and warnings displayed include your entire Marketing Cloud Engagement organization.
4. To view more details, scroll down to **Apex Action** and click it.
    
    - The EventDefinitionKey is tied to the entry event.
    - The OwnerMID is the business unit that the event belongs to.
    
    The count displayed includes journeys in your business unit. However, the limit count and warnings displayed include your entire Marketing Cloud Engagement organization.

## How Can I, as a Marketer, Act in Marketing Cloud Engagement to Prevent or Resolve Issues?

Review all active running journeys for each business unit, and stop unnecessary journeys.

1. On the Journey dashboard, click the object filter in the left pane.
2. Click the FILTER icon.
3. Select the **Active/Running** status.
4. Open the journey.
5. From the dropdown, select either **Stop This Version** or **Stop All Versions**.