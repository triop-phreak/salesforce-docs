---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00c4bc3cce68fd4618eeaa1585bdbe854e959cd662f1fdcd8b26ac482de99e72
title: Create Picklist Values for Key Account Management Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_key_account_management_create_custom_picklist_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_key_account_management_create_custom_picklist_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f02dfaf17716a20a59799c54afca859131c8bd2e2eb4b28a6af6ac7ba01d563
description: Tailor records according to the needs of your organization with custom picklist values. Define different role types, influencer levels, and strength categories for stakeholders. Create statuses for goals, plans, objectives, sprints, and tasks.
products:
  - Life Sciences
release: "264"
---
# Create Picklist Values for Key Account Management Records

Tailor records according to the needs of your organization with custom picklist values. Define different role types, influencer levels, and strength categories for stakeholders. Create statuses for goals, plans, objectives, sprints, and tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d171054e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d171054e66 ">To create picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d171054e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Create picklist values for the Account Plan Stakeholder’s Role Type field.
    
    Some examples of role types are internal and external.
    
    1. From the Account Plan Stakeholders object management settings, go to Field & Relationships.
    2. Click **Role Type**.
    3. Under Role Type Picklist Values, click **New**.
    4. Enter each picklist value on a separate line, such as to indicate whether a stakeholder is internal or external.
    5. Save your changes.
    6. Repeat these steps to add picklist values for the Influencer Level and Strength fields.
        
        Examples of influencer levels are district, national, and international. A stakeholder’s strength can be defined as low, medium, or high.
2. Create status values for territory business plans, account plans, account plan objectives, and sprints.
    1. From the Territory Business Plans object management settings, go to Field & Relationships.
    2. Click **Status**.
    3. Under Status Picklist Values, click **New**.
    4. Enter each picklist value on a separate line.
    5. Save your changes.
    6. Repeat these steps for account plans, account plan objectives, and sprints.
3. Create categories for assessment tasks, such as approve, survey, and claim.
    1. From the Assessment Task object management settings, go to Field & Relationships.
    2. Click **Category**.
    3. Under Category Picklist Values, click **New**.
    4. Enter each picklist value on a separate line.
    5. Save your changes.

#### See Also

- [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&type=5&language=en_US)