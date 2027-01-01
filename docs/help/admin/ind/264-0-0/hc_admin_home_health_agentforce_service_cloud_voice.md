---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ef994369663ee010996195f7e97d9e793d6f0096e0d1080a97e2518b48a547e
title: Set Up Salesforce Voice for Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_agentforce_service_cloud_voice.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_service_cloud_voice.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e08088a0f659b6e73cbaa5ae1c4d28546d1c373e40296f471501d4616669852e
description: Salesforce Voice (formerly Service Cloud Voice) leverages the power of Amazon Connect telephony to give care coordinators a seamless service experience interacting with patients. Turn on Salesforce Voice and configure a contact center to enable care coordinators to receive voice calls from patients.
products:
  - Health
release: "264"
---
# Set Up Salesforce Voice for Home Health

Salesforce Voice (formerly Service Cloud Voice) leverages the power of Amazon Connect telephony to give care coordinators a seamless service experience interacting with patients. Turn on Salesforce Voice and configure a contact center to enable care coordinators to receive voice calls from patients.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health, Salesforce Voice, and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d164269e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164269e66 ">To set up Salesforce Voice:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164269e66 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164269e66 ">To view the Amazon Contact Centers page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164269e66 ">
              <p>Customize Application </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Call Centers</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d164269e66 ">To create and manage a contact center:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d164269e66 ">Salesforce Voice Contact Center Admin</td>

          </tr>
        </tbody>
      </table>

Before you get started with the Salesforce Voice setup, complete the prerequisites such as selecting your telephony model and enabling Omni-Channel. See [Salesforce Voice Setup Prerequisites](https://help.salesforce.com/s/articleView?id=service.voice_setup_prereqs.htm&type=5&language=en_US).

1. Turn on and set up Salesforce Voice.
    - [Turn On Salesforce Voice with Amazon Connect](https://help.salesforce.com/s/articleView?id=service.voice_setup_enable.htm&type=5&language=en_US).
    - [Confirm your tax registration number](https://help.salesforce.com/s/articleView?id=service.voice_setup_confirm_tax_registration.htm&type=5&language=en_US).
2. [Set up a contact center for Salesforce Voice with Amazon Connect](https://help.salesforce.com/s/articleView?id=service.voice_setup_cc_create.htm&type=5&language=en_US).
3. [Assign care coordinators to the contact center](https://help.salesforce.com/s/articleView?id=service.voice_manage_access.htm&type=5&language=en_US) so that they can make or receive voice calls.