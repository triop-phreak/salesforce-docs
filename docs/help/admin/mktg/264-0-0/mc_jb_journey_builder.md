---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 312a2c85ea04c7be3512520586c907456ba21332f3d6a07107ef569650d664b3
title: Journeys and Messages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_journey_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_journey_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bd9ee9cd07489d0228ba5ce25f517a82036a09fa345e2eda078f670702972c9
description: Journey Builder is a campaign planning tool in Marketing Cloud Engagement that enables you to design and automate campaigns that guide customers through their journey with a brand. Its foundation is the journey, which is the communication plan you design. Canvas activities tell Journey Builder how to communicate to and direct contacts in the journey. Contacts enter from an entry source. The journey then continually evaluates contacts to determine when to move them to the next activity.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Journeys and Messages

Journey Builder is a campaign planning tool in Marketing Cloud Engagement that enables you to design and automate campaigns that guide customers through their journey with a brand. Its foundation is the journey, which is the communication plan you design. Canvas activities tell Journey Builder how to communicate to and direct contacts in the journey. Contacts enter from an entry source. The journey then continually evaluates contacts to determine when to move them to the next activity.

Journey Builder supports these Marketing Cloud Engagement editions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6161e43">Edition</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6161e46">Compatibility</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6161e49">Known Issues</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6161e52">MC Connect Considerations</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d6161e43 ">Core / Advanced</td>

          <td data-label="Compatibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d6161e46 ">Yes</td>

          <td data-label="Known Issues" class="slds-cell-wrap" style="vertical-align:top;" headers="d6161e49 ">None</td>

          <td data-label="MC Connect Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d6161e52 ">
            <ul>
              <li>Required Version: Marketing Cloud Connect/V5</li>

              <li>Multi-org support: N/A</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d6161e43 ">Enterprise 1.0</td>

          <td data-label="Compatibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d6161e46 ">
            <ul>
              <li>Parent Account: No</li>

              <li>On Your Behalf (OYB) Accounts: No</li>

              <li>Lock &amp; Publish Accounts: Yes</li>

            </ul>
          </td>

          <td data-label="Known Issues" class="slds-cell-wrap" style="vertical-align:top;" headers="d6161e49 ">
            <ul>
              <li>Sending from the top level of Enterprise 1.0 isn’t supported</li>

              <li>Sending from OYB account isn’t supported</li>

            </ul>
          </td>

          <td data-label="MC Connect Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d6161e52 ">Journey Builder doesn’t support the Salesforce Event as an entry source If there are
            several Enterprises 1.0 Lock &amp; Publish accounts connected to a Salesforce org.</td>

        </tr>
        <tr class="">
          <td data-label="Edition" class="slds-cell-wrap" style="vertical-align:top;" headers="d6161e43 ">Enterprise 2.0</td>

          <td data-label="Compatibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d6161e46 ">Yes</td>

          <td data-label="Known Issues" class="slds-cell-wrap" style="vertical-align:top;" headers="d6161e49 ">Can’t copy journeys from parent business units to child business units</td>

          <td data-label="MC Connect Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d6161e52 ">
            <ul>
              <li>Required Version: Marketing Cloud Connect/V5</li>

              <li>Multi-org support: N/A</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

- **[Journey Builder Prerequisites](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_prerequisites.htm&release=264.0.0&type=5)**  
    Review these items before using Journey Builder in Marketing Cloud Engagement whether you’re a marketer or administrator.
- **[Permissions for Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_required_permissions.htm&release=264.0.0&type=5)**  
    Marketing Cloud Engagement user permission settings supersede user permissions granted in the Journey Builder app. Review the list of permissions required to access these features in Journey Builder.
- **[How to Optimize Journey Builder Performance](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_optimize_sending_in_journey_builder.htm&release=264.0.0&type=5)**  
    The Journey Builder processing rate varies based on your data model, filters, configuration, activities, and content complexity. Journeys share processing resources, so stagger the start time for each journey to reduce the demand and increase the processing speed of individual journeys. Use the System Optimization Dashboard to identify and prioritize optimizations that could increase your overall throughput.
- **[The Journeys Dashboard](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_journeys_dashboard.htm&release=264.0.0&type=5)**  
    The Journeys Dashboard provides an overview of all the journeys you create in Journey Builder. The overview includes journey type, status, and the last date changes were made. You can also see which version of a journey is accepting new contacts. In this dashboard, you can sort by journey, status, performance by entry total and goal attainment, or last modified date. You can also filter the list of journeys, open a journey, and access the journey creation workspace.
- **[Manage Customer Journeys](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_journey_types.htm&release=264.0.0&type=5)**  
    Journey Builder’s enables you to efficiently create and track Single Send, Transactional Send, and Multi-Step customer journeys in Marketing Cloud Engagement from a unified workspace.
- **[Journey Settings](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_journey_settings.htm&release=264.0.0&type=5)**  
    To get the best performance from your journeys, configure Journey Settings to determine when the contact enters a Marketing Cloud Engagement journey and which address Journey Builder uses to message the contact.
- **[Entry Sources](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_entry_sources.htm&release=264.0.0&type=5)**  
    The entry source on the canvas tells Journey Builder where customers entering this journey come from. Each journey must include an entry source.
- **[Marketing Cloud Engagement Mobile App Events Overview](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_mobile_app_events.htm&release=264.0.0&type=5)**  
    Highly relevant and contextually aware interactions are the cornerstone of amazing customer experiences. Now, user behaviors on your mobile app can drive relevant and personalized touchpoints, powered by easy-to-configure listening rules in Journey Builder. Mobile App Events help your brand deliver mobile moments that matter by creating meaningful engagement, increasing brand loyalty, and generating a higher return on investment for your marketing campaigns.
- **[Use Data in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_using_data_in_journey_builder.htm&release=264.0.0&type=5)**  
    The essential functions of Journey Builder depend on data. To maximize the reach of your journeys, explore how you can use data for filtering, personalization, and other Journey Builder tasks.
- **[Goals in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_goals.htm&release=264.0.0&type=5)**  
    In Journey Builder, a goal is a measurement of customer actions that you want to promote. Measure goals based on a goal target you set by creating a filter on contact data. After you activate a journey, Journey Builder evaluates contact data against the filter set as the goal target. When Journey Builder determines that a contact has met the goal, that contact is counted in goal target statistics. Reaching the goal can also prompt the contact to exit, if applicable.
- **[Activity Types](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_activities_reference.htm&release=264.0.0&type=5)**  
    Learn what each Journey Builder activity does.
- **[Activity IDs in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_activity_id.htm&release=264.0.0&type=5)**  
    Find any activity’s unique identifier in a draft, running, paused, or stopped journey after the journey is saved. This feature helps customers and Support agents locate the issue when troubleshooting an activity.
- **[Message Activities](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_message_activities.htm&release=264.0.0&type=5)**  
    Messaging activities include email, SMS, LINE message, push notification, inbox message, in-app message, or any other form of content sent to contacts. To provide a mix of information about your brand or your product, vary the message content. Create message content before you build a journey.
- **[Journey Builder Activities](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_canvas_activities.htm&release=264.0.0&type=5)**  
    Canvas activities include messages, decisions, updates, or a combination of these elements
- **[Sales and Service Cloud Activities](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_sales_service_cloud_activities.htm&release=264.0.0&type=5)**  
    Use Sales and Service Cloud canvas activities in Journey Builder to create or update object records for connected Marketing Cloud Engagement contacts. You can grant users access to create or edit Sales and Service Cloud activities, except users with the Marketing Cloud Engagement Administrator role.
- **[Journey Builder Administration](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_administration.htm&release=264.0.0&type=5)**  
    Journey Builder includes an administrative interface that is accessed by clicking links in the top navigation.
- **[Analytics and History](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_analytics_and_history.htm&release=264.0.0&type=5)**  
    Journey Builder includes journey health, history, and dashboards.