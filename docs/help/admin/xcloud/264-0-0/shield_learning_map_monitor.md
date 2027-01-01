---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b290dfbdb893618e65e3032e2aaea64e28a24e9a998fea8c101d671c9f1abf32
title: Check in on Your Data (And Who’s Using It)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shield_learning_map_monitor.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shield_learning_map_monitor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 629977f6acfce1bfd9d5084b073aa2423e5db4e02402f56603fca8a46893b8c2
description: Use Event Monitoring and non-Shield Salesforce tools for an in-depth look into who’s using your data and how. Monitoring not only helps you understand how well your security policies are working, but also how users and systems respond to changes in system settings and company policies.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Check in on Your Data (And Who’s Using It)

Use Event Monitoring and non-Shield Salesforce tools for an in-depth look into who’s using your data and how. Monitoring not only helps you understand how well your security policies are working, but also how users and systems respond to changes in system settings and company policies.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/shield_learning_map_get_started.png" alt="Play icon in a circle"></span><strong>Monitor Events</strong></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_event_log_objects.htm&amp;release=264.0.0&amp;type=5" title="The Event Log Object framework surfaces event data stored in standard objects called Event Log Objects. They store critical event data that you can query via Salesforce Platform APIs. Event log objects contain many but not all events currently represented in the Event Log File framework. Unlike Event Log Files, which surface event data as CSV files, Event Log Objects allow querying of similar data via SOQL.">Access and Query Log Data with Event Log Objects</a></p>
            <p><em>REST API
                Developer Guide:</em>
              <a href="https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm" target="_blank">Use Event Monitoring via API </a>
            </p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_elf_browser.htm&amp;release=264.0.0&amp;type=5" title="Event Log File (ELF) Browser in Setup gives you quick access to event log files so you can explore and download all of your event log file data.">Access Event Log Files with the Event Log Browser</a></p>
            <p><em>REST API
                Developer Guide:</em>
              <a href="https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/event_log_file_hourly_overview.htm" target="_blank">Query or View Hourly Event Log Files
              </a>
            </p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.users_login_history.htm&amp;type=5&amp;language=en_US" target="_blank">Monitor Login History </a>(not part of
              Shield)</p>
            <p style="margin-bottom:0;"><em>Platform Events Developer Guide:</em>
              <a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_objects_monitoring.htm" target="_blank">Pair Real-Time and Platform Events</a>
            </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/shield_learning_map_build_2.png" alt="Wrench in a circle"></span><strong>Build Transaction Security Policies</strong>
            </p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_best_practices.htm&amp;release=264.0.0&amp;type=5" title="Transaction security policy management isn’t always easy, especially when you have many policies. To make sure that your policies remain functional, write and maintain them using these best practices. Well-structured and tested policies keep your employees and customers connected, productive, and secure.">Best Practices for Writing and Maintaining Transaction Security
                Policies</a>
            </p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_policy_types_report.htm&amp;release=264.0.0&amp;type=5" title="Report event policies monitor when data is viewed or downloaded from your reports.">Learn About ReportEvent Policies</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_policy_types_login.htm&amp;release=264.0.0&amp;type=5" title="Login event policies track login activity and enforce your login requirements.">Learn About LoginEvent Policies</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_policy_types_api.htm&amp;release=264.0.0&amp;type=5" title="API events monitor API transactions, such as SOQL queries and data exports.">Learn About ApiEvent Policies</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_policy_types.htm&amp;release=264.0.0&amp;type=5" title="Transaction Security is a framework that intercepts real-time events and applies appropriate actions to monitor and control user activity. Each transaction security policy has conditions that evaluate events and the real-time actions that are triggered after those conditions are met. The actions are Block, Multi-Factor Authentication, and Notifications. Before you build your policies, understand the available event types, policy conditions, and common use cases. Transaction Security is included in Real-Time Event Monitoring.">Plan More Kinds of Transaction Security Policies </a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_condition_builder.htm&amp;release=264.0.0&amp;type=5" title="Create a transaction security policy without writing a line of code. Condition Builder, available in Real-Time Event Monitoring, gives you a declarative way to create customized security policies to protect your data.">Build a Transaction Security Policy with Condition Builder</a>
            </p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_cb_examples.htm&amp;release=264.0.0&amp;type=5" title="Use these examples to help you convert your own real-world use cases into Condition Builder conditions.">See Transaction Security Policy Examples</a></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/shield_learning_map_analyze_end_2.png" alt="Magnifying glass in a circle"></span><strong>Use Threat Detection to Spot Anomalous Activity</strong>
            </p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_threat_detection.htm&amp;release=264.0.0&amp;type=5" title="Threat Detection uses statistical and machine learning methods to detect threats to your Salesforce org. While Salesforce identifies these threats for all Salesforce customers, you can view the information in the events with Threat Detection in Event Monitoring and investigate further if necessary. Threat Detection events do not count towards standard object storage limits.">Threat Detection Overview</a>
            </p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_td_ui_enable_app.htm&amp;release=264.0.0&amp;type=5" title="Before you can view the Threat Detection events in Salesforce and provide feedback, you must make the app visible to users. You also specify which of the tabs are visible to different user profiles.">Make the Threat Detection App Visible to Users </a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_td_ui_view_and_feedback.htm&amp;release=264.0.0&amp;type=5" title="View recent or all Threat Detection events using the Threat Detection app in the Salesforce UI. The displayed events are stored in their corresponding storage objects: ReportAnomalyEventStore, SessionHijackingEventStore, and CredentialStuffingEventStore. Associate a feedback object with a particular event to record the severity of the threat, such as Malicious or Not a Threat.">View Threat Events </a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_threat_detection_examples.htm&amp;type=5&amp;language=en_US" target="_blank">Report Anomaly Detection
                Examples</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_threat_detection_bestpractices.htm&amp;release=264.0.0&amp;type=5" title="Keep these tips and best practices in mind when you investigate unusual user behavior. They can help you find the information you require to make a well informed conclusion about your data’s safety.">Best Practices for Investigating Report Anomalies</a>
            </p>
          </td>

        </tr>
      </tbody>
    </table>