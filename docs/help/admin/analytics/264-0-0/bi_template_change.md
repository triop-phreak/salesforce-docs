---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 744ec279664e938b8551a4e681cb2fc9d1dfd2d72c148b69ecd5c30cf709b7db
title: Monitor Object Usage with the Change Analytics App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_change.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_change.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: adafb29466508e6d61b9884dbc2be8cfcb0269637f28782227c621dceec4a0f9
description: Bring your historical data to life and gain insights into how your team uses an object by visualizing data from any Salesforce object that uses field history. The Change Analytics template guides you through creating the app.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Monitor Object Usage with the Change Analytics App

Bring your historical data to life and gain insights into how your team uses an object by visualizing data from any Salesforce object that uses field history. The Change Analytics template guides you through creating the app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition. Requires a CRM Analytics license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d203562e44">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d203562e44 ">To create and manage the Change Analytics app:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d203562e44 ">Manage CRM Analytics Templated Apps</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d203562e44 ">To use the Change Analytics app:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d203562e44 ">Use CRM Analytics Templated Apps</td>
          </tr>
        </tbody>
      </table>

Before you create an app, make sure that:

- The object that you want to analyze has fields with [Field History Tracking](https://help.salesforce.com/s/articleView?id=xcloud.security_field_history_tracking.htm&type=5&language=en_US) and valid history records
- The Analytics Integration User has the appropriate [Salesforce field-level security](https://help.salesforce.com/s/articleView?id=analytics.bi_templates_field_level_security.htm&release=264.0.0&type=5 "Before creating an app from a template, you may have to give the Analytics Integration User access to all fields used in the app.") to view the fields that you want to analyze

1. From the Analytics tab or Analytics Studio, click **Create** and then select **App**.
2. Select the Change Analytics template to open the guided flow.
3. Select an object.
    
    Only the objects with history tracking enabled are listed.
4. Select up to eight fields to track.
    
    Only the object’s fields that have history records are listed.
5. Select up to eight fields to include with the tracked fields.
    
    The history for these fields isn’t tracked, but they’re included in the app’s datasets and dashboard filters for context.
6. Click **Looks good, next**.
7. Name and save your app.
    
    Use a name that makes the app easy to find. For example, if you’re analyzing changes in the Case object, use a name such as Case Object Change Analytics.

#### See Also

- [Create Apps from CRM Analytics Templates: Start Here](https://help.salesforce.com/s/articleView?id=analytics.bi_app_prebuilt_getting_started.htm&release=264.0.0&type=5 "Follow these general procedures when you create Apps from any CRM Analytics Template. Before you create an app, see the help for the CRM Analytics Template you want to use for requirements and instructions specific to that template.")