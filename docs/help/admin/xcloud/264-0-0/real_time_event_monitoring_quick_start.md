---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c75183e8796bcf5fc2300f59e090bbe5b9659ddebd6f02108c7762d59d04c04d
title: "Quick Start: Event Monitoring"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/real_time_event_monitoring_quick_start.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_quick_start.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a47d85f9b62a32109fb7f290adcaa61eb0fe19f1b2ddfcf28ba9fbedf90d4bc4
description: If you're new to Event Monitoring, this quick start guide walks you through the most direct path to get set up. Event Monitoring gives you access to detailed performance, security, and usage data on all of your Salesforce apps.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Quick Start: Event Monitoring

If you're new to Event Monitoring, this quick start guide walks you through the most direct path to get set up. Event Monitoring gives you access to detailed performance, security, and usage data on all of your Salesforce apps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning
              Experience.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions</p>
              <p style="margin-bottom:0;">Requires Salesforce Shield or Salesforce Event Monitoring add-on
                subscriptions.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d105178e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105178e73 ">To set up and use Event Monitoring:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105178e73 ">Event Monitoring User permission set</td>

          </tr>
        </tbody>
      </table>

Included in this guide:

- Assign the Event Monitoring Permission
- Turn On Event Monitoring
- Turn On Real-Time Event Monitoring Storage
- Set Up Event Log Object Dashboards
- Query and Visualize Event Log Objects
- Create Transaction Security Policies
- Set Up Threat Detection
- View Threat Detection Details and Provide Feedback
- Optional Resources
- Third-Party Integrations

## Assign the Event Monitoring Permission

Set up Event Monitoring with one permission. The Event Monitoring User permission gives you access to event log files (ELFs), event log objects (ELOs), real-time events, and the Threat Detection app.

1. From Setup, in the Quick Find box, enter Permission, and then click **Permission Sets**.
2. Click **Event Monitoring User** | **Manage Assignments**.
3. Select a user, and then click **Add Assignments**.

## Turn On Event Monitoring

Turn on critical ELF settings.

1. From Setup, in the Quick Find box, enter Event Monitoring, and then select **Event Monitoring Settings**.
2. Turn on:
    
    1. View event log data in analytics apps—Shows ELF data in CRM Analytics.
    2. Generate event log files—Generates over 70 different ELF types. Generate event log files is on by default for Shield & Event Monitoring customers.
    3. Retain event log files—Stores ELF data for one year.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
        
        Note If needed, Backup & Recover can retain ELF data for longer than a year.
    4. (Optional) Delete event monitoring data—Allows manual deletion of ELF data, which is sometimes required to meet regulatory and privacy requirements such as GDPR.
    5. (Optional) Enable Lightning Logger—Adds observability to your Lightning web components (LWCs) by using the Custom Component Instrumentation API. Manually instrument your org's LWCs by using the [Lightning Logger](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-logger.html?type=Develop). Logs generated by the Lightning Logger publish through the [Lightning Logger Event Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventlogfile_lightninglogger.htm).
    
    ![Settings for Real-Time Event Monitoring](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/real_time_event_monitoring_settings.png)

## Turn On Real-Time Event Monitoring Storage and Streaming

Real-Time Event Monitoring (RTEM) publishes user events in near real-time. You can store and query RTE data in Salesforce big objects for auditing and reporting purposes.

RTEM events stored in Salesforce don’t count against your data storage limits. Many of the storage events are Salesforce big objects, which are ideal for storing large volumes of data. See [Real-Time Event Monitoring Data Storage](https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_storage.htm&release=264.0.0&type=5 "With Real-Time Event Monitoring, you can store and query event data in Salesforce objects. Many of the storage events are Salesforce big objects, which are ideal for storing large volumes of data for up to six months. A big object stores the data natively in Salesforce so you can access it for reporting and other uses. Some storage events, such as for Threat Detection, are standard Salesforce objects.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note We recommend turning on storage for all real-time events.

You can subscribe to real-time events published by Salesforce to monitor activity in your org. See [Real-Time Event Monitoring Data Streaming](https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_streaming.htm&release=264.0.0&type=5 "Use Real-Time Event Monitoring to subscribe to standard events published by Salesforce to monitor activity in your org. You can subscribe to this data from an external data system of your choice using a Pub/Sub API client, or use event relays to send the real-time events to Amazon EventBridge.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Only turn on streaming if you plan to set up a subscriber by using CometD or the Pub/Sub API.

1. From Setup, in the Quick Find box, enter Event Manager, and then click **Event Manager**.
2. From the dropdown next to an event, click **Enable Storage** and **Enable Streaming**.

## Set Up Event Log Object Analytics

Gain visibility into platform performance, security threats, and user behavior when you transform log data by using event log objects (ELO) analytics. Actionable insights help you proactively identify and resolve latent system bottlenecks and detect security anomalies before they impact the production environment.

Before you set up ELO analytics, confirm that you have:

- The Event Monitoring User permission set assigned.
- The Event Monitoring Analytics Admin or Event Monitoring Analytics User permission set license assigned.

1. Check that [CRM Analytics](https://help.salesforce.com/s/articleView?id=ind.mfg_admin_enable_analytics.htm&type=5&language=en_US) is enabled.
2. From the App Launcher, find and select **Analytics Studio**.
3. Click **Create**, and select **App**.
4. In the Search bar, enter Event Monitoring Event Log Objects Analytics.
5. Click the **Event Monitoring Event Log Objects Analytics** template, and then click **Continue**.
6. Name your app and click **Create**.
    
    ![ELO analytics for threats and access](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/real_time_event_monitoring_elo_dashboard.png)

## Query and Visualize Event Log Objects

Access and analyze visual log data quickly for earlier detection of security and performance incidents.

1. From Setup, in the Quick Find box, enter Analytics Studio, and select **Analytics Studio**.
2. To create a dashboard, click **Create** and then, from the dropdown list, select **Dashboard**.
3. Drag the **Chart** option to your dashboard.
4. To select a data source, click the new chart.
5. In the data source window, go to the **Salesforce Object** tab.
6. To see all event log objects, search for event log.
7. Select the event log object data you want to visualize. See [Visualize Data With Charts](https://help.salesforce.com/s/articleView?id=analytics.bi_visualize.htm&type=5&language=en_US).
8. You can visualize your data in a variety of chart types using Salesforce Direct. Limit the number of panels on your dashboard to avoid any timeouts. See [Salesforce Direct Data Queries](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_step_sf_direct_limitations.htm&type=5&language=en_US).
    
    ![Event Log Object dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/ELO_Dashboard.png)

## Create Transaction Security Policies

Use the Transaction Security Condition Builder to create transaction security policies (TSPs) that can notify you or block an action when a user takes a potentially malicious or risky action in Salesforce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Work with your InfoSec or security teams to select appropriate events and configure transaction security policies correctly. Engaging security stakeholders helps to align Event Monitoring with your overall security strategy and compliance goals.

For information on included TSPs, examples, and using Apex for advanced use cases, see [Essential Transaction Security Policies to Enhance Your Security Posture](https://help.salesforce.com/s/articleView?id=xcloud.top_transaction_security_policies.htm&release=264.0.0&type=5 "Transaction Security Policies (TSPs) provide a dynamic and automated way to monitor and control user interactions with your Salesforce data, adding a crucial layer of security by responding to suspicious activities in real-time. These TSPs are some of the best for enhancing your security posture. TSPs are organized by Security Lenses, a group of topics that shows how security teams usually look at risk and enforce policy.").

This example creates a policy that notifies you when someone downloads a report that contains more than 10,000 records.

1. From Setup, in the Quick Find box, enter Transaction Security, and then select **Transaction Security Policies**.
2. Click **New**, and then select **Condition Builder**.
3. Click **Next**.
4. Select or enter:
    1. Event: **Report Event**
    2. Condition Logic: **All Conditions Are Met (AND)**
    3. Condition: **Operation Equals ReportExported**
    4. Condition: **Rows Processed Greater than** 10,000
5. Click **Next**.
6. Select or enter:
    1. Action: **None**
    2. Notification: **Email Notification**
    3. Recipient: **Select yourself**
    4. Name: Enter a name
    5. Status: **Enabled**
7. Click **Finish**.

## Set Up Threat Detection

Before you can view the Threat Detection events in Salesforce and provide feedback, you must make the app visible to users. You also specify which of the tabs are visible to different user profiles.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note We recommend creating transaction security policies that notify you when threat detection events are published.

Confirm that you have the [Event Monitoring User permission set](https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_quick_start.htm&release=264.0.0&type=5 "Set up Event Monitoring with one permission. The Event Monitoring User permission gives you access to event log files (ELFs), event log objects (ELOs), real-time events, and the Threat Detection app."), which includes View Threat Detection Events.

1. Use Event Manager to enable streaming and storage for the Threat Detection events: ReportAnomalyEvent, SessionHijackingEvent, GuestUserAnomalyEvent, LoginAnomalyEvent and CredentialStuffingEvent.Create a permission set that’s associated with the Salesforce license.
2. Edit the Tab Settings of each user profile that uses the Threat Detection app and specify the visibility of the tabs. The tabs are named Report Anomaly Event Store, Session Hijacking Event Store, Credential Stuffing Event Store, and Threat Detection Feedback.
    
    For example, system administrators usually access everything in the UI, so set the visibility of all tabs to Default On for the System Administrator profile. If you created a Threat Detection Administrator profile, set the same visibility. If you don’t want standard users to view feedback, set the visibility of Threat Detection Feedback for the Standard User profile to Tab Hidden.
3. From Setup, in the Quick Find box, enter App Manager.
4. Edit the Threat Detection app by selecting **Edit** in the dropdown to the right of the app.
    
    ![Lightning Experience App Manager with Threat Detection app highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/rtem_td_ui_leap.png)
5. In the Assign to Profiles section, select the profiles for which the Threat Detection app is visible.
    
    ![Assign to Profiles section of the Threat Detection app in the App Manager, with System Administrator, Threat Detection Administrator, and Standard User selected in the Visibility column.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/rtem_td_ui_leap_assign_profiles.png)
6. Save your changes.

## View Threat Detection Details and Provide Feedback

Threat Detection uses statistical and machine learning methods to detect threats to your Salesforce org, and captures that data in real-time event objects. View recent or all Threat Detection events using the Threat Detection app in the Salesforce UI.

1. From the App Launcher, find and select **Threat Detection**.
2. Click the tabs for list views of recent or all events stored in the Threat Detection objects.
3. To view event details, click the event.
    
    See [Threat Detection](https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_threat_detection.htm&release=264.0.0&type=5 "Threat Detection uses statistical and machine learning methods to detect threats to your Salesforce org. While Salesforce identifies these threats for all Salesforce customers, you can view the information in the events with Threat Detection in Event Monitoring and investigate further if necessary. Threat Detection events do not count towards standard object storage limits.") for information on how to read threat event details.
4. To view feedback associated with an event, click **Related** .

After you review a threat event, click **Feedback**. Your feedback helps Salesforce train the machine learning and AI models to classify threat severity more accurately.

## Optional Resources

Now that you have access to Event Monitoring features, learn more about what else you can do.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.003300330033%">
            <col style="width:33.66336633663366%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105178e905">Resource</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105178e908">Description</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105178e911">Link</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d105178e905 ">Learning maps</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105178e908 ">Get a consolidated view of Event Monitoring-related documentation and Trailhead
                content.</td>

              <td data-label="Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d105178e911 ">See the Monitor Events tab of the <a href="https://help.salesforce.com/s/articleView?id=xcloud.shield_learning_map_monitor.htm&amp;type=5&amp;language=en_US" target="_blank">Check in on Your Data (And Who’s Using It) Learning
                  Map</a>.</td>

            </tr>
            <tr class="">
              <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d105178e905 ">Supported event types</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105178e908 ">View the schemas for the different events.</td>

              <td data-label="Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d105178e911 ">
                <ul>
                  <li><a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventlogfile_supportedeventtypes.htm" target="_blank">Event Log File Event Types</a></li>

                  <li><a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_objects_monitoring.htm" target="_blank">Real-Time Event Monitoring Objects</a></li>

                  <li><a href="https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_event_log_objects.htm&amp;type=5&amp;language=en_US" target="_blank">Event Log Objects</a></li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d105178e905 ">Salesforce Help</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105178e908 ">Review in-depth content and options for Event Monitoring.</td>

              <td data-label="Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d105178e911 "><a href="https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_overview.htm&amp;type=5&amp;language=en_US" target="_blank">Event Monitoring</a></td>

            </tr>
            <tr class="">
              <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d105178e905 ">Trailhead</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105178e908 ">Practice by using Event Monitoring, ELFs, and event data in Trailhead.</td>

              <td data-label="Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d105178e911 ">
                <ul>
                  <li><a href="https://trailhead.salesforce.com/content/learn/modules/event_monitoring" target="_blank">Event Monitoring</a></li>

                  <li><a href="https://trailhead.salesforce.com/content/learn/modules/event_monitoring_analytics" target="_blank">Setup the Event Monitoring Analytics app</a></li>

                  <li><a href="https://trailhead.salesforce.com/content/learn/modules/enhanced_transaction_security" target="_blank">Enhanced Transaction Security</a></li>

                  <li><a href="https://trailhead.salesforce.com/content/learn/modules/realtime-event-monitoring" target="_blank">Real-Time Event Monitoring</a></li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d105178e905 ">Open source dashboards</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105178e908 ">Take advantage of community-supported Event Monitoring dashboards after setting up the Event
                Monitoring Analytics app.</td>

              <td data-label="Link" class="slds-cell-wrap" style="vertical-align:top;" headers="d105178e911 ">
                <ul>
                  <li>The <a href="https://github.com/seamusocionnaigh/eventmonitoringplus" target="_blank">Event Monitoring Plus github repo</a> contains a lightweight
                    collection of CRM Analytics dashboards to help you gain a better understanding of Event
                    Monitoring data.</li>

                  <li>The <a href="https://appexchange.salesforce.com/listingDetail?listingId=a0N3u00000QsqH4EAJ&amp;tab=e" target="_blank">Value Analytics app</a> includes pre-built dashboards for:<ul>
                      <li>Sales, Service &amp; Leads Value Analytics</li>

                      <li>Apex Performance</li>

                      <li>Apex Errors</li>

                      <li>Tech Debt</li>

                      <li>Lightning Performance</li>

                    </ul>
                    Value Analytics requires a full CRM Analytics license.</li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

## Third-Party Integrations

Most security information and event management (SIEM) and observability solutions can import Event Monitoring data through our APIs. These partners and SIEM solutions support connections that make it easy to import Event Monitoring data.

Salesforce Event Monitoring Partner Connectors    
| Partner Name | ELF Connector | RTEM Connector | Link / Reference |
| --- | --- | --- | --- |
| Appomni | No | Yes | [App Exchange Listing](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N3A00000G0pvBUAR) |
| AWS App Fabric | Yes | No | [AppFabric](https://docs.aws.amazon.com/appfabric/latest/adminguide/salesforce.html) |
| Better Cloud | No | Yes | [Blog Post](https://www.bettercloud.com/monitor/custom-triggers-with-salesforce-rtem/) |
| Coralogix | Yes | Yes | [Documentation](https://coralogix.com/docs/salesforce-integration/) |
| Datadog | Yes | Yes | [Blog Post](https://www.datadoghq.com/blog/monitor-salesforce-logs-datadog/) |
| Dynatrace | Yes | Yes | [Salesforce Streaming API](https://www.dynatrace.com/hub/detail/salesforce-streaming-api/?query=salesforce) |
| Enforce | Yes | Yes | [Enforce + EM App Exchange Listing](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000HDyS1UAL) |
| Exabeam | No | No | Not Available. Possible through custom implementation. |
| Fair Warning | Yes | Yes | [App Exchange Listing](https://appexchange.salesforce.com/listingDetail?listingId=a0N3000000B5YHjEAN&tab=e) |
| IBM - Qradar | Yes | No | [Qradar Docs](https://www.ibm.com/docs/en/dsm?topic=security-configuring-salesforce-monitoring-server-communicate-qradar) |
| Microsoft Sentinel | Yes | No | [Support for ELF](https://learn.microsoft.com/en-us/azure/sentinel/data-connectors/salesforce-service-cloud) |
| New Relic | Yes | Yes | [New Relic PDF](https://newrelic.com/sites/default/files/2021-08/NR_SolutionSheet_Salesforce.pdf) |
| Rapid7 | No | No | [Rapid 7](https://docs.rapid7.com/insightidr/salesforce/) |
| Securonix | Yes | No | [Securonix](https://documentation.securonix.com/bundle/securonix-multi-tenant-user-guide/page/content/beta-deployment-guides/salesforce-eventlog-api.htm) |
| Splunk | Yes | Yes | [ELF Add-On](https://splunkbase.splunk.com/app/3549?_gl=1*hxli6t*_ga*MTc0OTY2NDEyNy4xNjY1NjEzMDA4*_gid*OTU5Mzg4MTU2LjE2NjczMTEwNDI.*_ga_5EPM2P39FV*MTY2NzMxMTA0Mi4xLjEuMTY2NzMxMTA3MC4zMi4wLjA.&_ga=2.263593412.959388156.1667311042-1749664127.1665613008); [Splunk Add-on for Salesforce Streaming API](https://splunkbase.splunk.com/app/5689?_gl=1*14jpyfo*_ga*MTc0OTY2NDEyNy4xNjY1NjEzMDA4*_gid*OTU5Mzg4MTU2LjE2NjczMTEwNDI.*_ga_5EPM2P39FV*MTY2NzMxMTA0Mi4xLjEuMTY2NzMxMTA4NC4xOC4wLjA.&_ga=2.37419112.959388156.1667311042-1749664127.1665613008) |
| Sumo Logic | Yes | No | [Sumo Logic](https://www.sumologic.com/help/docs/integrations/saas-cloud/salesforce/) |
| Varonis | Yes | No | Not Available |
| Wazuh SIEM/XDR via Elastic ELK | Yes | Yes | Wazuh can use [Elastic ELK filebeat connector](https://www.elastic.co/guide/en/beats/filebeat/current/filebeat-input-salesforce.html) to ingest EM ELF or RTEM data. |