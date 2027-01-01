---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 375e857bec77738f2424d6809efaad0f2e5c7c54832985f7546a5a550e637d15
title: Add Custom Fields in the Promotion Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/interaction_studio_custom_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.interaction_studio_custom_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89f898de80a8b90ef810985a14e96911cd0c048030c9c09dd0983c3d1252b735
description: The Promotion Extract, Transform, Load (ETL) jobs in Marketing Cloud Personalization (formerly Interaction Studio) require three fields that aren't available in the Promotion object. Before you send your Promotion object data to Marketing Cloud Personalization, add the required fields in the Promotion object.
products:
  - Loyalty Management
release: "264"
---
# Add Custom Fields in the Promotion Object

The Promotion Extract, Transform, Load (ETL) jobs in Marketing Cloud Personalization (formerly Interaction Studio) require three fields that aren't available in the Promotion object. Before you send your Promotion object data to Marketing Cloud Personalization, add the required fields in the Promotion object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Orgs that have the B2C - Loyalty, B2C - Loyalty Plus, B2B - Loyalty, Loyalty Management - Growth, or Loyalty Management - Advanced license, Data Cloud, and Interaction Studio in Marketing Cloud enabled.</td></tr></tbody></table>

These are the required fields in the Promotion object.

   
| Custom Field Label | Custom Field API Name | Field Type | Required |
| --- | --- | --- | --- |
| URL | URL\_\_c | URL | Yes |
| Image URL | ImageURL\_\_c | URL | Yes |
| Content Zones | ContentZones\_\_c | Text | Yes |

To filter promotions that you don't want to send to Marketing Cloud Personalization, add another Checkbox type field. For example, you can name the field as SendToInteractionStudio\_\_c

Add the custom fields to the page layouts of Promotion. After you update the page layouts, ensure that loyalty program managers add values for the custom fields in new and existing Promotion records that you want to send to Interaction Studio.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43836e161">Custom Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43836e164">Value</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Custom Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43836e161 ">URL</td>

          <td data-label="Value" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d43836e164 ">For more information about the values that you can add to these
            fields, see <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_etl_promotion_data_feed.htm&amp;type=5&amp;language=en_US" target="_blank">Promotion ETL File Format</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Custom Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43836e161 ">Image URL</td>

        </tr>
        <tr class="">
          <td data-label="Custom Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d43836e161 ">Content Zones</td>

        </tr>
      </tbody>
    </table>