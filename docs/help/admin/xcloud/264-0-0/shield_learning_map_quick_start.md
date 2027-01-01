---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb6b52e5cf5af6c47c58a8cff08d0b5a305d78272be9539543ec8c18787e07a3
title: Quick Start for Salesforce Shield
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shield_learning_map_quick_start.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shield_learning_map_quick_start.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0df60a891cdc95434cdfefb21a76fb351c361a37f387034686eee9555afd4a4f
description: Set up Shield features and start using them right away. This learning map guides you through how to scan your org for sensitive data, encrypting search indexes with just a few clicks, setting up access to event logs, and creating a prebuilt transaction security policy. You can also see how others are using Shield as part of their broader Salesforce implementation strategy and learn more about Shield features.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Quick Start for Salesforce Shield

Set up Shield features and start using them right away. This learning map guides you through how to scan your org for sensitive data, encrypting search indexes with just a few clicks, setting up access to event logs, and creating a prebuilt transaction security policy. You can also see how others are using Shield as part of their broader Salesforce implementation strategy and learn more about Shield features.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/shield_learning_map_get_started.png" alt="Play icon in a circle"></span></p>
            <p><strong>Get Inspired</strong></p>
            <p><a href="https://www.salesforce.com/platform/own-integration/" target="_blank">Own’s Data Resilience Tools, Now Part of
                Salesforce</a></p>
            <p><em>Customer Success Story:</em>
              <a href="https://www.salesforce.com/resources/customer-stories/scalable-wealth-management-solution-rbc-us/?d=pb" target="_blank">RBC Wealth Management Wows New Clients with
                Onboarding in 24 Minutes.</a>
            </p>
            <p><em>Customer Success Story:</em>
              <a href="https://www.salesforce.com/resources/customer-stories/humana-data-building-patient-trust/" target="_blank">How Humana uses data to bring patients back to the
                doctor.</a>
            </p>
            <p style="margin-bottom:0;"><em>Customer Success Story:</em>
              <a href="https://www.salesforce.com/resources/customer-stories/year-up-increase-staff-efficiency/" target="_blank">How Year Up raised staff efficiency 45% and saved
                4,500 hours annually.</a>
            </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/shield_learning_map_analyze_2.png" alt="Magnifying glass in a circle"></span></p>
            <p><strong>Find and Classify Sensitive Data</strong></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.data_detect_considerations.htm&amp;release=264.0.0&amp;type=5" title="Here are suggestions for improving your organization’s security posture around sensitive information handling.">Data Detect
                Considerations</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.data_detect_perm_setup.htm&amp;release=264.0.0&amp;type=5" title="Give users access to all policy actions, such as editing policies or viewing all records related to a Data Detect job session.">Manage User Access to Data Detect</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.data_detect_create_scan_policy.htm&amp;release=264.0.0&amp;type=5" title="Data Detect scans search for sensitive ‌data across selected objects and fields. Create multiple policies that help you find sensitive data that users inadvertently enter into fields across your Salesforce org.">Create a Data Detect
                Policy and Run a Scan</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.data_detect_sensitive_data_categories.htm&amp;release=264.0.0&amp;type=5" title="Sensitive data categories are multilevel validations used to detect sensitive data within the Salesforce org. Data Detect supports these types of sensitive data categories. A scan policy searches for any categories that you select, so only use the ones that you need.">Data Detect
                Sensitive Data Categories</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.data_detect_custom_regex.htm&amp;release=264.0.0&amp;type=5" title="Use regular expressions to define your own custom patterns for detecting sensitive data for each Data Detect scan policy in addition to the provided sensitive data categories. Some custom patterns that you can use include organization-specific information such as student IDs, employee IDs, or contract numbers. Scan results include instances of the custom patterns detected.">Use Custom Patterns in Data Detect Scan Policies</a></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/shield_learning_map_explore_2.png" alt="Compass in a circle"></span></p>
            <p><strong>Encrypt Your First Set of Data</strong></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_encryptable_data.htm&amp;type=5&amp;language=en_US" target="_blank">Review What You Can Encrypt</a></p>
            <p><em>Own
                from Salesforce:</em>
              <a href="https://help.salesforce.com/s/articleView?id=platform.shield_ext_pe_analyzer.htm&amp;type=5&amp;language=en_US" target="_blank">Use Platform Encryption Analyzer to Prepare
                Sensitive Data for Encryption</a>
            </p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_permissions.htm&amp;release=264.0.0&amp;type=5" title="Assign permissions to users according to their roles regarding encryption and key management. Some users need permission to select data for encryption, while other users require combinations of permissions to work with certificates or key material. Enable these permissions for user profiles just like you do for any other user permission.">Choose Permissions for Encryption Tasks</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_pe_search_encryption_enable_seas.htm&amp;release=264.0.0&amp;type=5" title="In orgs that use the updated search index framework, you use a DEK that’s secured by a root key in the search index encryption process. Sometimes you must search for personally identifiable information (PII) or for data that’s encrypted in the database. When you search your org, the results are stored in search index files in plaintext — a potential vulnerability. You can encrypt these search index files with Shield Platform Encryption, adding another layer of security to your data.">Encrypt Search Index Files with a Root Key</a></p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/shield_learning_map_data_1.png" alt="Bar graph in a circle"></span></p>
            <p><strong>Set Up Access to Event Logs</strong></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_enable.htm&amp;release=264.0.0&amp;type=5" title="You can set user access to Event Monitoring through profiles and permission sets.">Assign Permissions to Access to Event Monitoring</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.event_monitoring_monitor_events_with_event_manager.htm&amp;release=264.0.0&amp;type=5" title="Manage streaming and storage settings for Real-Time Event Monitoring events declarative with the Event Manager. You can also manage settings programmatically with the Metadata API. Real-Time Event Monitoring helps you monitor and detect standard events in Salesforce in near real-time. You can store the event data for auditing or reporting purposes. You can create transaction security policies using Condition Builder—a point-and-click tool—or Apex code.">Turn
                on Storage and Streaming for Real-Time Events</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_elf_browser.htm&amp;release=264.0.0&amp;type=5" title="Event Log File (ELF) Browser in Setup gives you quick access to event log files so you can explore and download all of your event log file data.">Access Event Log Files with the Event Log Browser</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_event_log_objects.htm&amp;release=264.0.0&amp;type=5" title="The Event Log Object framework surfaces event data stored in standard objects called Event Log Objects. They store critical event data that you can query via Salesforce Platform APIs. Event log objects contain many but not all events currently represented in the Event Log File framework. Unlike Event Log Files, which surface event data as CSV files, Event Log Objects allow querying of similar data via SOQL.">Access and Query Log Data with Event Log Objects</a></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/shield_learning_map_build_2.png" alt="Wrench in a circle"></span></p>
            <p><strong>Make a Transaction Security Policy</strong></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_policy_list.htm&amp;type=5&amp;language=en_US" target="_blank">Review Types of Transaction Security Policies</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_actions_notifs.htm&amp;release=264.0.0&amp;type=5" title="When a real-time event triggers a transaction security policy, you can block a user or enforce multi-factor authentication (MFA). You can also optionally receive in-app or email notifications of the event.">Review Transaction Security Policy Actions and
                Notifications</a></p>
            <p><a href="https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_cb_examples.htm&amp;release=264.0.0&amp;type=5" title="Use these examples to help you convert your own real-world use cases into Condition Builder conditions.">See Transaction Security Policy Examples</a></p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_condition_builder.htm&amp;release=264.0.0&amp;type=5" title="Create a transaction security policy without writing a line of code. Condition Builder, available in Real-Time Event Monitoring, gives you a declarative way to create customized security policies to protect your data.">Build a Transaction Security Policy</a></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/shield_learning_map_and_more.png" alt="Open book in a circle"></span></p>
            <p><strong>Learn More About Shield</strong></p>
            <p><em>Trailhead:</em>
              <a href="https://trailhead.salesforce.com/content/learn/trails/shield" target="_blank">Secure Your Apps with Salesforce
                Shield</a>
            </p>
            <p><em>Trailhead:</em>
              <a href="https://trailhead.salesforce.com/content/learn/modules/data-detect-quick-look/get-to-know-data-detect" target="_blank">Data Detect: Quick
                Look</a>
            </p>
            <p><em>Trailhead:</em>
              <a href="https://trailhead.salesforce.com/content/learn/modules/platform-encryption-for-data-cloud" target="_blank">Platform Encryption for Data Cloud: Quick
                Look</a>
            </p>
            <p><em>Salesforce Datasheet:</em>
              <a href="https://www.salesforce.com/content/dam/web/en_us/www/assets/pdf/platform/event-monitoring.pdf" target="_blank">Gain Visibility and Insights into Your Data with
                Event Monitoring</a>
            </p>
            <p><em>Salesforce Datasheet:</em>
              <a href="https://www.salesforce.com/content/dam/web/en_us/www/documents/platform/Shield-Field-Audit-Trail.pdf" target="_blank">Track Changes to Sensitive Data with Field Audit
                Trail</a>
            </p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_preface.htm&amp;type=5&amp;language=en_US" target="_blank">Shield Platform Encryption Architecture
                Guide</a></p>
          </td>

        </tr>
      </tbody>
    </table>