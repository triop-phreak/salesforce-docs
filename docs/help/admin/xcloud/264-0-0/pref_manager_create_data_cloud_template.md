---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b50f252898fa90f46d9158689a56a99e2c35fc181e81e59db0b68a6e0f4d09d9
title: Create a Data 360 Subscription Consent Template and Preference Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pref_manager_create_data_cloud_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pref_manager_create_data_cloud_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d3bf3d03eda207f2f803271d27d89a01c3e900764dea434d59b1bf05cf2f60e
description: Create a Data 360 consent template, activate the template, and use the consent template to create a preference form. Use the form to collect consent from users for email and SMS engagement channel types.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Create a Data 360 Subscription Consent Template and Preference Form

Create a Data 360 consent template, activate the template, and use the consent template to create a preference form. Use the form to collect consent from users for email and SMS engagement channel types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic in <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2641e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2641e72 ">To use Preference Manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2641e72 ">Manage Preference Manager</td>

          </tr>
        </tbody>
      </table>

Consent record IDs use a fixed format: `<contact point name>#<communication subscription consent type id>`. Any value that you enter in the Consent Record Name field doesn’t take effect.

1. From the Preference Manager dashboard, under Preference Manager, click **Consent Templates**, and then click **New Consent Template**.
2. On the Data 360 tab, select the Subscription template type, and click **Next**.
    
    Forms generated from a subscription consent template support consent for either the Email or SMS engagement channel type.
3. Under Data Stream Source, from the dropdown, select the Salesforce Data 360 source org from where you’re ingesting consent information.
4. In Engagement Channel Type, select **Engagement Channel Type** as the data stream and then click **Update**.
5. In the Engagement Channel Type search field, enter and select the engagement channel type that you want to include, such as email.
6. Click **Update**, and then click **Next**.
7. Under Communication Subscription Channel Type, from the Data Stream dropdown list, select **CommSubscriptionChannelType** and select **CommSubscription** for the display name.
8. Click **Update**. Your Communication Subscription Channel Type options from Data 360 populate.
9. Move the Communication Subscription Channel Type objects that you want to include to the Selected panel, and then click **Next**.
10. Give your consent template a name, and click **Save & Activate**.
11. Navigate to the Privacy Center Preference Manager tab.
12. [Create a template-based preference form](https://help.salesforce.com/s/articleView?id=xcloud.preference_manager_create_form.htm&type=5&language=en_US) using the Data 360 Subscription Consent template.