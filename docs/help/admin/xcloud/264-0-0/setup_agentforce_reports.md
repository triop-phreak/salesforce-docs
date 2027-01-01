---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e52dedab49475498e5a1d912fe1b6b1ab92573520f9a2414cd287a724bb8acac
title: Reports and Dashboards in Setup with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_agentforce_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c036e561c395cf742f5dd548d9c580ce92033e25ea6c512db25d1db0f1897cf1
description: Use Agentforce to create custom report types to meet your users’ reporting requirements. The agent examines existing report types to find some related to your request. It also proposes the structure of a new custom report type that closely matches your specifications.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Reports and Dashboards in Setup with Agentforce

Use Agentforce to create custom report types to meet your users’ reporting requirements. The agent examines existing report types to find some related to your request. It also proposes the structure of a new custom report type that closely matches your specifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited, and Developer</strong> Editions with <strong>Foundations</strong> or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46285e82">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46285e82 ">To use Setup with Agentforce:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46285e82 ">
                <p>The required permissions for Setup with Agentforce. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review access requirements for Setup with Agentforce and how to configure this access for users. All users must be assigned permissions to turn on or use the Setup agent.">Grant Permissions to Use Setup with Agentforce</a>.</p>
                <p>AND</p>
                <p style="margin-bottom:0;">The required permissions for the task listed in the
                  table.</p>
              </td>

            </tr>
          </tbody>
        </table>

Turn on Reports and Dashboards tasks and requests in Setup with Agentforce.

1. From Setup, use the Quick Find box to find and select **Reports and Dashboards Settings**.
2. Turn on **Provision Data Cloud Assets for Custom Report Types**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Reports and Dashboards tasks and requests consume Data 360 credits. For more information, see [Setup with Agentforce Usage Model](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_usage.htm&release=264.0.0&type=5 "Setup with Agentforce uses generative AI and Data 360 to ingest, store, and process data.").

- **[Reports and Dashboards Tasks and Requests](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_reports.htm&release=264.0.0&type=5)**  
    Agentforce can help you with these tasks and requests related to reports and dashboards.

## Reports and Dashboards Tasks and Requests

Agentforce can help you with these tasks and requests related to reports and dashboards.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Working with custom report types requires Data 360 to be enabled in your org.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:50%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46285e214">Supported Task</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46285e217">Example Requests</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46285e220">Additional Required User Permissions</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d46285e214 ">Get information on supported tasks for reports and dashboards</td>

                <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d46285e217 ">
                  <ul>
                    <li>“What can you do related to reports and dashboards?”</li>

                    <li>“How can you help me with reports and dashboards?”</li>

                  </ul>
                </td>

                <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d46285e220 ">None</td>

              </tr>
              <tr class="">
                <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d46285e214 ">Suggest an existing report type that meets specific criteria or create a new report
                  type if one doesn't exist </td>

                <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d46285e217 ">
                  <ul>
                    <li>“Create a report type on Accounts, Contacts, and Opportunities.”</li>

                    <li>“Create a report type with service cases, entitlements, and customer satisfaction
                      surveys.”</li>

                  </ul>
                </td>

                <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d46285e220 ">
                  <p>Manage Report Types</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Data Cloud User permission set</p>
                </td>

              </tr>
            </tbody>
          </table>

### Report and Dashboard Considerations

- Report type evaluation and creation can take up to 24 hours to become available after Setup with Agentforce is enabled.
- Reports and dashboards functionality isn’t available in orgs with Trial status.