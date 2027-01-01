---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a475f2f0aae8b49dd310c86c81e852a84c378d403855d805ce51124da505fe43
title: Transaction Security
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/enhanced_transaction_security_policy_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_policy_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de0e01588708642ddccf7c9656dfc21249ea922e5de8b6980677d0f5de688018
description: Transaction Security is a framework that intercepts real-time events and applies appropriate actions to monitor and control user activity. Each transaction security policy has conditions that evaluate events and the real-time actions that are triggered after those conditions are met. The actions are Block, Multi-Factor Authentication, and Notifications. Before you build your policies, understand the available event types, policy conditions, and common use cases. Transaction Security is included in Real-Time Event Monitoring.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Transaction Security

Transaction Security is a framework that intercepts real-time events and applies appropriate actions to monitor and control user activity. Each transaction security policy has conditions that evaluate events and the real-time actions that are triggered after those conditions are met. The actions are Block, Multi-Factor Authentication, and Notifications. Before you build your policies, understand the available event types, policy conditions, and common use cases. Transaction Security is included in Real-Time Event Monitoring.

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
            <p>Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions</p>
            <p style="margin-bottom:0;">Requires Salesforce Shield or Salesforce Event Monitoring add-on
              subscriptions.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Condition Builder vs. Apex

Condition Builder is a Setup feature that allows you to build policies with clicks, not code. Policies monitor events, which are categories of user activity built on objects in the SOAP, REST, and Bulk APIs. When you build your policy using Condition Builder, you choose which fields on these objects you want to monitor for customer activity. Because your policy’s actions are conditional to the fields that users interact with, these fields are called conditions. When you create a policy, you choose the conditions you want your policy to monitor and the action the policy takes when the conditions are met. The conditions available in Condition Builder are a subset of all the event objects fields and vary based on the objects.

If you create an Apex-based policy, you can use any of the event object’s fields. For example, Records isn’t available as a Condition Builder condition for the ReportEvent event object. But you can use the `ReportEvent.Records` field in an Apex class that implements the `TxnSecurity.EventCondition` interface. Visit the API Object Reference to view event object fields.

## Conditions at a Glance

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note To protect against data exfiltration, Salesforce provides a default Transaction Security Policy (TSP) that automatically monitors large report exports and enforces multi-factor authentication (MFA). Read more about this enabled by default TSP in [ReportEvent](https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_policy_types_report.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70076e100">Event Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70076e103">Conditions Available in Condition Builder</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70076e106">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Event Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e100 ">ApiEvent</td>

            <td data-label="Conditions Available in Condition Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e103 ">API Type, API Version, Application, Client, Elapsed Time,
              Operation, Platform, Queried Entities, Query, Rows Processed, Session Level, Source IP, User
              Agent, User ID, Username</td>

            <td data-label="Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e106 ">Block, Notifications</td>

          </tr>
          <tr class="">
            <td data-label="Event Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e100 ">ApiAnomalyEventStore</td>

            <td data-label="Conditions Available in Condition Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e103 ">User, Username, SourceIp, Score, QueriedEntities,
              Operation, RowsProcessed, UserAgent</td>

            <td data-label="Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e106 ">Notifications</td>

          </tr>
          <tr class="">
            <td data-label="Event Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e100 ">BulkApiResultEventStore</td>

            <td data-label="Conditions Available in Condition Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e103 ">Query, SessionLevel, SourceIp, UserId,
              Username</td>

            <td data-label="Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e106 ">Block, Notifications</td>

          </tr>
          <tr class="">
            <td data-label="Event Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e100 ">CredentialStuffingEventStore</td>

            <td data-label="Conditions Available in Condition Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e103 ">AcceptLanguage, LoginUrl, Score, SourceIp,
              UserAgent, UserId, Username</td>

            <td data-label="Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e106 ">Notifications</td>

          </tr>
          <tr class="">
            <td data-label="Event Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e100 ">FileEventStore</td>

            <td data-label="Conditions Available in Condition Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e103 ">Can Download PDF, Content Size, Content Download ID,
              Content Version ID, Evaluation Time, File Action, File Name, File Source, File Type,
              Is Latest Version, Policy Outcome, Process Duration, Session Level, Source IP,
              Transaction Security Policy ID, User ID, Username, Version Number</td>

            <td data-label="Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e106 ">Block, Notifications</td>

          </tr>
          <tr class="">
            <td data-label="Event Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e100 ">ListViewEvent</td>

            <td data-label="Conditions Available in Condition Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e103 ">Application Name, Developer Name, Event Source, List
              View ID, Name, Name of Columns, Number of Columns, Order By, Owner ID, Queried
              Entities, Rows Processed, Scope, Session Level, Source IP, User ID, Username</td>

            <td data-label="Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e106 ">
              <p>Block, Notifications, Multi-Factor Authentication (for UI
                logins)</p>
              <p style="margin-bottom:0;">Multi-factor authentication isn’t supported for list views in Lightning
                pages, so the action is upgraded to Block.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Event Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e100 ">LoginEvent</td>

            <td data-label="Conditions Available in Condition Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e103 ">API Type, API Version, Application, Authentication Method
              Reference, Browser, Country, Login Subtype, Login Type, Login URL, Platform, Session Level,
              Source IP, TLS Protocol, User ID, User Type, Username</td>

            <td data-label="Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e106 ">Block, Notifications, Multi-Factor Authentication (for UI
              logins)</td>

          </tr>
          <tr class="">
            <td data-label="Event Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e100 ">PermissionSetEventStore </td>

            <td data-label="Conditions Available in Condition Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e103 ">Event Source, Operation, Permissions,
              Permission Type, User Count, User ID, Username</td>

            <td data-label="Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e106 ">Block, Notifications</td>

          </tr>
          <tr class="">
            <td data-label="Event Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e100 ">ReportAnomalyEventStore</td>

            <td data-label="Conditions Available in Condition Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e103 ">Report, Score, SourceIp, UserId, Username</td>

            <td data-label="Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e106 ">Notifications</td>

          </tr>
          <tr class="">
            <td data-label="Event Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e100 ">ReportEvent</td>

            <td data-label="Conditions Available in Condition Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e103 ">Dashboard ID, Dashboard Name, Description, Event Source,
              Format, Is Scheduled, Name, Name of Columns, Number of Columns, Operation, Owner ID, Queried
              Entities, Report ID, Rows Processed, Scope, Session Level, Source IP, User ID,
              Username</td>

            <td data-label="Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e106 ">Block, Notifications, Multi-Factor Authentication (for UI
              logins)</td>

          </tr>
          <tr class="">
            <td data-label="Event Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e100 ">SessionHijackingEventStore</td>

            <td data-label="Conditions Available in Condition Builder" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e103 ">CurrentUserAgent, CurrentIp, CurrentPlatform,
              CurrentScreen, CurrentWindow, PreviousUserAgent, PreviousIp, PreviousPlatform,
              PreviousScreen, PreviousWindow, Score, SourceIp, UserId, Username</td>

            <td data-label="Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d70076e106 ">Notifications</td>

          </tr>
        </tbody>
      </table>

- **[Types of Transaction Security Policies](https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_policy_list.htm&release=264.0.0&type=5)**  
    You can create transaction security policies on these Real-Time Event Monitoring events.
- **[Essential Transaction Security Policies to Enhance Your Security Posture](https://help.salesforce.com/s/articleView?id=xcloud.top_transaction_security_policies.htm&release=264.0.0&type=5)**  
    Transaction Security Policies (TSPs) provide a dynamic and automated way to monitor and control user interactions with your Salesforce data, adding a crucial layer of security by responding to suspicious activities in real-time. These TSPs are some of the best for enhancing your security posture. TSPs are organized by Security Lenses, a group of topics that shows how security teams usually look at risk and enforce policy.
- **[Transaction Security Actions and Notifications](https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_actions_notifs.htm&release=264.0.0&type=5)**  
    When a real-time event triggers a transaction security policy, you can block a user or enforce multi-factor authentication (MFA). You can also optionally receive in-app or email notifications of the event.
- **[Build a Transaction Security Policy with Condition Builder](https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_condition_builder.htm&release=264.0.0&type=5)**  
    Create a transaction security policy without writing a line of code. Condition Builder, available in Real-Time Event Monitoring, gives you a declarative way to create customized security policies to protect your data.
- **[Create a Transaction Security Policy That Uses Apex](https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_apex.htm&release=264.0.0&type=5)**  
    Use Setup to create an transaction security policy that uses Apex. You can specify an existing Apex class or create an empty class that you then code. The Apex class must implement the `TxnSecurity.EventCondition` interface.
- **[Best Practices for Writing and Maintaining Transaction Security Policies](https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_best_practices.htm&release=264.0.0&type=5)**  
    Transaction security policy management isn’t always easy, especially when you have many policies. To make sure that your policies remain functional, write and maintain them using these best practices. Well-structured and tested policies keep your employees and customers connected, productive, and secure.
- **[Transaction Security Metering](https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_metering.htm&release=264.0.0&type=5)**  
    Transaction Security uses resource metering to help prevent malicious or unintentional monopolization of shared, multi-tenant platform resources. Metering prevents transaction security policy evaluations from using too many resources and adversely affecting your Salesforce org.
- **[Exempt Users from Transaction Security Policies](https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_exempt.htm&release=264.0.0&type=5)**  
    If you have transaction security policies that work well for most users, but not all, you can assign specific users the Exempt from Transaction Security user permission. Assign this permission only when transaction security policy metering regularly blocks business-critical actions. For example, assign it to users who make bulk or automated bulk API calls. You can assign this user permission to integration users or admins responsible for transaction security policies who you don't want to get blocked.
- **[Test and Troubleshoot Your New Policy](https://help.salesforce.com/s/articleView?id=xcloud.enh_txn_sec_migration_troubleshoot.htm&release=264.0.0&type=5)**  
    If your transaction security policy isn't behaving as you expect, check out these testing and troubleshooting tips to diagnose the problem.