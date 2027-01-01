---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5b2337e28b76ecc92b13fb43bf0364a289e46bac805b330439d0a3bf0b72a6e
title: Org Health and Usage in Setup with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_agentforce_org_health_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_org_health_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9e72eae1f8faac8973e1421fc7eefe8109d94e0d7203fe6fd4440fc91d68f1f
description: Use Agentforce to get information about your org’s health and usage metrics and explore your metrics with an agent. Org Health and Usage on the Setup page shows metrics for security, performance, trust, usage, and more. Click “Ask Agentforce” to get more details about individual metric health and how to improve it.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Org Health and Usage in Setup with Agentforce

Use Agentforce to get information about your org’s health and usage metrics and explore your metrics with an agent. Org Health and Usage on the Setup page shows metrics for security, performance, trust, usage, and more. Click “Ask Agentforce” to get more details about individual metric health and how to improve it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited, and Developer</strong> Editions with <strong>Foundations</strong> or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d117969e76">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e76 ">To use Setup with Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e76 ">The required permissions for Setup with Agentforce. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review access requirements for Setup with Agentforce and how to configure this access for users. All users must be assigned permissions to turn on or use the Setup agent.">Grant Permissions to Use Setup with Agentforce</a>.</td>

        </tr>
      </tbody>
    </table>

The Org Health and Usage page is available to Salesforce admins, even if you aren’t using Setup for Agentforce. If you aren't using Setup with Agentforce, you can navigate to the metrics Setup page for more details. For more information about Org Health and Usage metrics and severity thresholds, see [Monitor Org Health and Usage in Setup](https://help.salesforce.com/s/articleView?id=xcloud.setup_org_health_usage.htm&release=264.0.0&type=5 "Org Health and Usage in Setup provides insight into the health of your org and opportunities to improve it. The dashboard ranks metrics for security, performance, trust, usage, and more based on severity, so the metrics that need your attention appear first.").

Agentforce can help you with these tasks and requests related to org health and usage. Select **Ask Agentforce** to explore your metrics with an agent, or select **Go to Page** to navigate to the metric's Setup page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117969e137">Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117969e140">Supported Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117969e143">Ask Agentforce Examples</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e137 ">Org Health Overview</td>

            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e140 ">
              <p>Get an overview of your org’s health and usage across different metrics.</p>
              <p style="margin-bottom:0;">This overview is available by asking Agentforce via the utterance box. </p>
            </td>

            <td data-label="Ask Agentforce Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e143 ">
              <ul>
                <li>“What is the health and usage of my org?”</li>

                <li>“Where does my org usage reach a critical point?”</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e137 ">Security Score</td>

            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e140 ">
              <p style="margin-bottom:0;">Review org’s Security Health Check score, and ask the agent to identify
                noncompliant security risk items based on their severity.</p>
            </td>

            <td data-label="Ask Agentforce Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e143 ">
              <ul>
                <li>“Give me my Org security status.”</li>

                <li>“What is my org Health check score?”</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e137 ">Login Errors</td>

            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e140 ">
              <p style="margin-bottom:0;">Ask the agent to break down a full list of most recent login failures, and identify
                users impacted.</p>
            </td>

            <td data-label="Ask Agentforce Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e143 ">
              <ul>
                <li>“Give me a summary of my org’s login errors over the past 48 hours.”</li>

                <li>“Show me login errors by type.”</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e137 ">Guest User Exposure</td>

            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e140 ">
              <p style="margin-bottom:0;">Ask the agent to identify data exposed to guest users, such as potentially personally
                identifying information and object and record counts.</p>
            </td>

            <td data-label="Ask Agentforce Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e143 ">
              <ul>
                <li>“Am I exposing any potentially sensitive personal information?”</li>

                <li>“Show me objects that may expose potentially personal information to guest users.”</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e137 ">User Access</td>

            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e140 ">
              <p style="margin-bottom:0;">Ask the agent which permission sets and roles are underutilized, such as;
                unassigned permission sets that aren’t assigned to users or included in any permission set
                groups, permission sets with low user assignment, and unassigned roles.</p>
            </td>

            <td data-label="Ask Agentforce Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e143 ">
              <ul>
                <li>“Which permissions have a low number of users?”</li>

                <li>“Do I have any unassigned roles in my org?”</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e137 ">Apex</td>

            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e140 ">
              <p style="margin-bottom:0;">Ask the agent to check Apex limits and the health of your Apex classes, focusing on your
                org’s namespace.</p>
            </td>

            <td data-label="Ask Agentforce Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e143 ">
              <ul>
                <li>“Do I have any outdated Apex versions?”</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e137 ">Storage</td>

            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e140 ">
              <p style="margin-bottom:0;">Ask the agent to check your org’s storage consumption, what and who is consuming it, and
                how much data and file storage remain.</p>
            </td>

            <td data-label="Ask Agentforce Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e143 ">
              <ul>
                <li>“What is my current org storage usage?”</li>

                <li>“Is our org running out of storage?”</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e137 ">Release Updates</td>

            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e140 ">
              <p style="margin-bottom:0;">Ask the agent to review pending release updates and determine their impact on your
                org.</p>
            </td>

            <td data-label="Ask Agentforce Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e143 ">
              <ul>
                <li>“What release updates are overdue in my org?”</li>

                <li>“Which release updates are due soon?”</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e137 ">Custom Component Errors</td>

            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e140 ">
              <p>Ask the agent to analyze which custom components have errors and break down errors by
                Browser, Operating System, or Pages. Focus on specific components, see their errors and
                troubleshoot.</p>
              <p style="margin-bottom:0;">This health metric is only available with Agentforce, in Setup with Agentforce. </p>
            </td>

            <td data-label="Ask Agentforce Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e143 ">
              <ul>
                <li>“Do I have any custom component errors?”</li>

                <li>“What is causing my custom component error?”</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e137 ">Performance Errors</td>

            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e140 ">
              <p style="margin-bottom:0;">Ask an agent to identify your orgs most recent and common performance errors. </p>
            </td>

            <td data-label="Ask Agentforce Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e143 ">
              <ul>
                <li>“Has my org had any performance errors in the last 24 hours?”</li>

                <li>“How is my org performing?”</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e137 ">Lightning Experience Performance</td>

            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e140 ">
              <p style="margin-bottom:0;">Ask an agent to provide insights on Lightning Experience performance based on Salesforce
                Experienced Page Time (EPT), comparing week-over-week trends. Ask for opportunities to
                optimize performance in your org.</p>
            </td>

            <td data-label="Ask Agentforce Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e143 ">
              <ul>
                <li>“How does my org’s Lightning Performance this week compare to its performance last
                  week?”</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e137 ">Most Used Licenses</td>

            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e140 ">
              <p style="margin-bottom:0;">Ask an agent to track the consumption of licenses in your org and identify which licenses
                are closest to their maximum allowable amount.</p>
            </td>

            <td data-label="Ask Agentforce Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e143 ">
              <ul>
                <li>“How many of my User licenses am I currently using?”</li>

                <li>“Am I reaching the limit of my available user licenses?”</li>

                <li>“Which licenses am I using the most?”</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e137 ">Trust Advisements</td>

            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e140 ">
              <p style="margin-bottom:0;">Ask an agent to provide the most recent trust recommendations, based on your orgs trust
                and availability requirements.</p>
            </td>

            <td data-label="Ask Agentforce Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d117969e143 ">
              <ul>
                <li>“What are my org’s availability risks?”</li>

                <li>“Give me recommendations to improve my org’s trust and availability.”</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note

The Org Health and Usage page is available to all Salesforce admins, even if you aren't using Setup with Agentforce. For more information about Org Health and Usage metrics and severity thresholds, see [Monitor Org Health and Usage in Setup](https://help.salesforce.com/s/articleView?id=xcloud.setup_org_health_usage.htm&release=264.0.0&type=5 "Org Health and Usage in Setup provides insight into the health of your org and opportunities to improve it. The dashboard ranks metrics for security, performance, trust, usage, and more based on severity, so the metrics that need your attention appear first.").