---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09c87aead93c0c4694d62a98be0b7afca1155c9f0f592f19879b4fa6a5973f74
title: Automatically Apply Entitlements to Cases and More
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/auto_mapping_entitlements.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.auto_mapping_entitlements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82dd3b93cb23b39442e7b9293954c58c30a03949aab171159db793fa9f8cab72
description: Automatically apply the correct entitlements and consecutively the correct SLA policy to cases, work orders, and incidents based on predefined rules. This reduces manual effort and ensures compliance, improving service rep productivity, and minimizing SLA violations. This feature is available only with the new simplified setup experience.
products:
  - Service Cloud
release: "264"
---
# Automatically Apply Entitlements to Cases and More

Automatically apply the correct entitlements and consecutively the correct SLA policy to cases, work orders, and incidents based on predefined rules. This reduces manual effort and ensures compliance, improving service rep productivity, and minimizing SLA violations. This feature is available only with the new simplified setup experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d124776e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124776e59 ">To set up entitlement-related lookups on cases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124776e59 ">
              <p style="margin-bottom:0;">Manage Entitlements</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Entitlements are applied automatically only when a record is created. If you update an existing record so that it later matches an application rule, the entitlement isn't applied automatically.

1. From Setup, enter SLA policies in the Quick Find box, then select **SLA Policies** under SLA Management.
2. On the Auto Apply Entitlements tab, click **New**.
3. Enter order and select an entitlement. Only entitlements with an SLA policy attached to them will show up. Entitlements with a higher order are applied to the record if conditions for more than one entitlement evaluate to true (1 being the highest order).
4. Create the rule a record must match for the entitlement to apply to it:
    1. Select **All Conditions Are Met (AND)** if you want the entitlement to apply when all of the defined conditions are met.
    2. Select **Any Condition Is Met (OR)** if you want the entitlement to apply when any of the defined conditions is met.
    3. Select **Custom Condition Logic Is Met** if you want the entitlement to apply when the defined custom logic condition(s) is met.
5. Add conditions and click **Save**.