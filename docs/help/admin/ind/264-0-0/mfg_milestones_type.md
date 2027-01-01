---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8c85dc29809ea6d55bf6611960f3be5b69138a87f19e496c7e46dc20fa643fe
title: Create or Update Event and Milestone Types in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_milestones_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_milestones_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75e4220e28e0feccfab20d63e6fbc77c32875ac318fa7c61bcb3822b1bfd5eb7
description: Create asset milestones, business milestones, and person life events if the default types don’t meet your business needs. Deactivate and activate the values as needed.
products:
  - Manufacturing
release: "264"
---
# Create or Update Event and Milestone Types in Manufacturing Cloud

Create asset milestones, business milestones, and person life events if the default types don’t meet your business needs. Deactivate and activate the values as needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72236e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72236e63 ">To customize Person Life Events, Business Milestones, and Asset Milestones: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72236e63 ">Customize Application </td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for the Person Life Event, Business Milestone, or Asset Milestone object, go to Fields & Relationships.
2. Click **Event Type** or **Milestone Type**.
3. Under Event Type Picklist Values or Milestone Type Picklist Values, click **New**, and then add the new milestone types.
4. To make a picklist value the default option for selection, select **Default**.
5. Under Event Type Picklist Values or Milestone Type Picklist Values, click **Deactivate** next to the value that you want to deactivate.
6. To activate an event type or milestone type, under Inactive Values, click **Activate** next to the value.
7. Save your changes.
    
    If your instance uses Translation Workbench, notify your translators when you add or update picklist values so that the new picklist values are translated.