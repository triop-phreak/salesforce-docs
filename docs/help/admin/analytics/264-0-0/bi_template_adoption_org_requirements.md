---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f317018fcde5c4172b44b681ecadd958675f3e3165f5f4bf4ad0c2c269bc1903
title: Set Up Your Org for the Adoption Analytics App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_adoption_org_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_adoption_org_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0b456f99037a0153a84354b81419fbc1db7a2ff09e32b0c056c09d037fc9b4e
description: Before creating an app from the Adoption Analytics template, configure your org to collect the necessary data. The app collects logs that track how often users open CRM Analytics apps, dashboards, and lenses. If you have the CRM Analytics Plus or CRM Analytics Growth license, your app includes Analytics log data. Your app includes Event Monitoring bundle data if you also have the Event Monitoring license.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Set Up Your Org for the Adoption Analytics App

Before creating an app from the Adoption Analytics template, configure your org to collect the necessary data. The app collects logs that track how often users open CRM Analytics apps, dashboards, and lenses. If you have the CRM Analytics Plus or CRM Analytics Growth license, your app includes Analytics log data. Your app includes Event Monitoring bundle data if you also have the Event Monitoring license.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition. All app users have a CRM Analytics Plus or CRM Analytics Growth license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69939e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69939e64 ">To create and manage the Adoption Analytics app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69939e64 ">
              <p>Access Adoption Analytics Templates and Apps</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage CRM Analytics
                Templated Apps</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69939e64 ">To use the Adoption Analytics app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69939e64 ">Use CRM Analytics Templated Apps</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Event, and then select **Event Monitoring Settings**.
2. Turn on **View event log data in analytics apps** and **Generate event log files**.
3. In the Quick Find box, enter Analytics, and then select **Settings**.
4. Select **Extract Adoption Analytics Metadata via Dataflow**.
5. Save your changes.