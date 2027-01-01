---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 229e7c7099c17e8315cbe662f53bc90c753f81368d1ff4ae3949b14a7512308d
title: Create Communication Capping Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_communication_capping_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_communication_capping_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 905084aee66666ced0f1461c4c55aee98456f95b9d079671191e10717922e593
description: Create capping rules to apply to the communication capping activation targets in Data Cloud. You can create a capping rule in the UI or by uploading a JSON file with the rule conditions. You can apply rules individually at each parameter level or cumulatively at the enterprise level.
products:
  - Data 360
release: "264"
---
# Create Communication Capping Rules

Create capping rules to apply to the communication capping activation targets in Data Cloud. You can create a capping rule in the UI or by uploading a JSON file with the rule conditions. You can apply rules individually at each parameter level or cumulatively at the enterprise level.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d175330e57">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d175330e57 ">To create a Communication Capping
              rule</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d175330e57 ">
              <p>One of these permission sets: </p>
              <ul>
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. On the Capping Rulesets tab, select **New**.
2. To create a rule using the UI workflow, select **Create from Scratch**.
3. Click **Next**.
4. Configure the rule.
    1. For Start Date and End Date, enter the timeframe for which the rule is valid.
    2. Select the parameter values from the dropdown list.
        
        The available parameters are based on how Communication Capping was set up.
    3. For Frequency, select how often to apply the rule.
    4. Select the limit type.
        
        Profile limits cap communications to individuals filtered by the selected parameters. Parameter limits apply to channels and other parameter values.
    5. Select the communication channel.
    6. For Limits, enter the maximum number of communications that can be sent through the selected channel.
5. Save the rule.

The communication capping rules are created. You can create as many rules as required. You can edit, delete, or copy a rule by using the dropdown menu in the row.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example For the following rule settings, no more than one SMS per day is sent to any individual who has purchased an insurance policy and falls into the Medium net worth category.

- Lines of Business: Insurance
- Net Worth Category: Medium
- Limit Type: Profile
- Limit: 1
- Channel: SMS
- Frequency: Daily

After creating the capping rules, create a communication capping activation target.