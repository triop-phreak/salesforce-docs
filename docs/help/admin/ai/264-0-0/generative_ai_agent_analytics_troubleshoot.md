---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 942e7e50374aa64158b6f7e6ce454fe9b41b8179be518a34825d2239dc2845d4
title: Troubleshoot Agentforce Observability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_agent_analytics_troubleshoot.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_troubleshoot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fc02cbf8862b9ee9ef91dfa10e62b8326abe6c15c880482159bf98f218f797e
description: Agentforce Observability brings Agent Analytics, sessions and intents, and session tracing together in one place. Use this page to fix missing dashboards, apps, permission sets, and data, resolve sandbox and consumption differences, and restore intent generation and clustering.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Troubleshoot Agentforce Observability

Agentforce Observability brings Agent Analytics, sessions and intents, and session tracing together in one place. Use this page to fix missing dashboards, apps, permission sets, and data, resolve sandbox and consumption differences, and restore intent generation and clustering.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agentforce Observability is available in Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Salesforce Foundations or <strong>Agentforce 1</strong> Edition. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agent Analytics and Agentforce Session Tracing are available in <strong>Government Cloud Plus</strong> and <strong>Government Cloud Plus Defense</strong>. For availability by feature, see <a href="https://help.salesforce.com/s/articleView?id=005390568&amp;type=1&amp;language=en_US" target="_blank">Agentforce in Government Cloud Available Products and Features</a>.</td></tr></tbody></table>

Issues can show up in Agentforce Studio, in Setup, or as missing data such as a data lake object. Find the issue, then apply the fix.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:66.66666666666666%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d182778e89">Issue</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d182778e92">Resolution</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e89 ">The Agent Analytics semantic model isn’t available, or data isn’t displayed in a
            demo or trial org.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e92 ">Turn on Agentforce Session Tracing.</td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e89 ">The dashboard says the admin disabled report creation, or that relationships
            changed.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e92 ">Clone the dashboard. A clone uses the current relationships and report
            settings.</td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e89 ">Agent Analytics dashboards aren’t visible on the Agent Analytics page.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e92 ">
            <p>Tableau Next is required to view Agent Analytics dashboards. Salesforce Foundations
              includes Tableau Next.</p>
            <ul>
              <li>If Salesforce Foundations isn’t turned on, <a href="https://help.salesforce.com/s/articleView?id=xcloud.base_salesforce_foundations_setup.htm&amp;language=en_US" target="_blank">turn on Salesforce Foundations</a>.</li>

              <li>If Agentforce was turned on before May 2025 and the org uses the
                conversation-based consumption model, contact your account executive. Ask to move
                the legacy Foundations license to Salesforce Foundations - Entitlements - Flex
                Credits, or to Salesforce Foundations - Entitlements - Conversations if you aren’t
                moving to Flex Credits.</li>

              <li>Or purchase Tableau Next separately.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e89 ">You can’t find the Tableau Next Limited Consumer permission set.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e92 ">
            <p>Salesforce Foundations includes the Tableau Next Limited Consumer permission set,
              which lets users view Agent Analytics dashboards.</p>
            <ul>
              <li>If Salesforce Foundations isn’t turned on, <a href="https://help.salesforce.com/s/articleView?id=xcloud.base_salesforce_foundations_setup.htm&amp;language=en_US" target="_blank">turn on Salesforce Foundations</a>.</li>

              <li>If Agentforce was turned on before May 2025 and the org uses the
                conversation-based consumption model, contact your account executive. Ask to move
                the legacy Foundations license to Salesforce Foundations - Entitlements - Flex
                Credits, or to Salesforce Foundations - Entitlements - Conversations if you aren’t
                moving to Flex Credits.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e89 ">Installed analytics apps don’t appear in Agentforce Studio or on the Agent
            Analytics Setup page.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e92 ">
            <p>Turn on the prerequisites for those apps. An installed app stays installed, but it
              doesn’t appear when a prerequisite is turned off.</p>
            <ul>
              <li>Agentforce Session Tracing collects and stores session data for every analytics
                app.</li>

              <li>Some apps need an extra setting. Employee Agent Analytics requires the Employee
                Agent feature.</li>

            </ul>
            <p style="margin-bottom:0;">For more information, see <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace_setup.htm&amp;release=264.0.0&amp;type=5" title="Turn on Agentforce Session Tracing to collect and store, in Data 360, detailed data about agent sessions. By default, Agentforce Session Tracing is off. For orgs with only one dataspace, it’s turned on by default.">Set Up Agentforce Session Tracing</a> and <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_setup.htm&amp;release=264.0.0&amp;type=5" title="Turn on Agentforce Session Tracing, install Agent Analytics, and then turn on optional features only when you need them.">Set Up Agent
                Analytics</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e89 ">Agent Analytics apps aren’t visible in a sandbox.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e92 ">
            <p>Connections are copied to the sandbox, but authentication data isn’t. Connectors
              stay in <strong class="uicontrol">Needs Activation</strong> until you activate them. For the
              full sandbox setup, see <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_setup.htm&amp;release=264.0.0&amp;type=5" title="Turn on Agentforce Session Tracing, install Agent Analytics, and then turn on optional features only when you need them.">Set Up Agentforce Observability</a>.</p>
            <ul>
              <li>From Setup, go to <strong class="uicontrol">Data 360 Setup</strong>, select
                <strong class="uicontrol">Ingestion API</strong>, select <strong class="uicontrol">AgentOpt</strong>,
                and click <strong class="uicontrol">Activate</strong>.
              </li>

              <li>From Data 360 Setup, go to <strong class="uicontrol">Salesforce CRM</strong>. Activate the
                Home org connection, and then activate the CRM Connector data streams.</li>

              <li>Turn Agentforce Session Tracing off and then on. Observability Intent Clustering
                turns on when you turn on Session Tracing.</li>

            </ul>
            <p style="margin-bottom:0;">Ingestion API data streams activate after you reconnect the connectors and turn
              Session Tracing off and on. Activate CRM Connector data streams yourself.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e89 ">An app shows <strong class="uicontrol">Failed to Install</strong>, and the app allows only
            one instance per data space.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e92 ">
            <p>Select <strong class="uicontrol">Reinstall</strong>. <strong class="uicontrol">Reinstall</strong> appears
              instead of <strong class="uicontrol">Update</strong> or <strong class="uicontrol">Reconfigure</strong>.
              Reinstall removes the failed instance and installs again in the same data
              space.</p>
            <p style="margin-bottom:0;">Without Reinstall, uninstall the failed app and delete its logs before you install
              again.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e89 ">Digital Wallet data lake and data model objects aren’t visible in a
            sandbox.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e92 ">
            <p style="margin-bottom:0;">Open the production org. Those objects don’t exist in a sandbox. Every usage record
              is written to the TenantEnrichedUsageEvent data lake object in the home (production)
              org and tagged with <code>UsageReportingOrgId</code> and
              <code>UsageBusinessEnvType</code>.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e89 ">Sandbox consumption isn’t visible in the sandbox dashboard or in Data 360
            objects.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e92 ">
            <p>Open the Digital Wallet dashboard in the production org. Agent Analytics shows only
              data stored in the current org. Sandbox usage records are stored on that same
              TenantEnrichedUsageEvent data lake object, so they don’t appear in sandbox Data 360
              objects.</p>
            <p style="margin-bottom:0;">The production Digital Wallet dashboard shows all consumption, including sandbox
              usage. To see sandbox-only usage, filter TenantEnrichedUsageEvent by
              <code>UsageBusinessEnvType = 'Sandbox'</code>. To limit the results to one
              sandbox, also filter by <code>UsageReportingOrgId</code>.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e89 ">Flex Credits for an agent and its connected subagent are one total in Agent
            Analytics and on the Sessions &amp; Intents page, but separate totals on the Digital
            Wallet dashboard.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e92 ">
            <p>Treat that split as expected. Agent Analytics and the Sessions &amp; Intents page
              roll Flex Credits for the agent and its connected subagents into one total per
              session. Digital Wallet reports each agent on its own, so the agent and each
              connected subagent have separate totals.</p>
            <p>Add the Digital Wallet totals to match the session total. For example, 120 Flex
              Credits for the agent plus 60 for the connected subagent equals the 180 shown in
              Agent Analytics and on the Sessions &amp; Intents page.</p>
            <p style="margin-bottom:0;">Use Agent Analytics or Sessions &amp; Intents for the combined session cost. Use
              Digital Wallet to see what each agent or connected subagent consumed.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e89 ">A user can’t view metrics.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e92 ">Assign the <strong class="uicontrol">API Enabled</strong> permission.</td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e89 ">Intents aren’t generated.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e92 ">Wait for the session to close. The intent pipeline runs after the session closes
            or after 3 hours of inactivity.</td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e89 ">Intents aren’t clustered.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e92 ">Wait for more sessions and for the wait period to pass. Clustering needs enough
            sessions with intents, typically about 50, and it starts about 12 hours after the
            first successful intent run.</td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e89 ">A session has an intent that doesn’t appear in the session trace.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e92 ">Wait for clustering to tag it. The session trace lists only tagged intents.
            Clustering tags an intent when it groups at least 10 similar intents, and it runs
            about weekly. An uncommon request may not be grouped yet.</td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e89 ">Intent processing takes longer than expected.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e92 ">Wait up to 24 hours. High data volume or limited system resources can extend
            processing. Intent generation usually needs about 5 to 7 sessions. If the first
            attempt doesn’t succeed, let more sessions accumulate.</td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e89 ">Session counts in the Session Tracing Data Model and MessagingSession don’t
            match.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e92 ">Treat the difference as expected. Each system defines a session differently. The
            Session Tracing Data Model records a session for each agent invocation.
            MessagingSession keeps context for a returning authenticated user.</td>

        </tr>
        <tr class="">
          <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e89 ">Agent Analytics ingestion fails, or CRM data doesn’t appear.</td>

          <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d182778e92 ">
            <p>Assign the Platform Integration User to the <strong class="uicontrol">Data 360 Salesforce
                Connector</strong> permission set and turn on the permission set. On the
              permission set, turn on access for each required object and field, including
              <strong class="uicontrol">View Setup and Configuration</strong>.
            </p>
            <p>In a sandbox, also activate the Salesforce CRM connector and its data streams. From
              Data 360 Setup, go to <strong class="uicontrol">Salesforce CRM</strong>, activate the Home org
              connection, and then activate the CRM Connector data streams.</p>
            <p style="margin-bottom:0;">For setup steps, see <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_setup.htm&amp;release=264.0.0&amp;type=5" title="Turn on Agentforce Session Tracing, install Agent Analytics, and then turn on optional features only when you need them.">Set Up Agentforce Observability</a>.</p>
          </td>

        </tr>
      </tbody>
    </table>