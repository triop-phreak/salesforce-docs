---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 557ae5d917a442aaf00355004d705bea2ea8434ad87286ce38160afc4d9ddca4
title: Deactivate Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/api_catalog_deactivate_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.api_catalog_deactivate_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7abf57b869b9ace4ad6e6cadb4ea551554c702df14f129c83e9e4686ae77cbd
description: Deactivate actions for APIs if you no longer need the actions.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Deactivate Actions

Deactivate actions for APIs if you no longer need the actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d168452e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d168452e65 ">To access API Catalog:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d168452e65 ">
              <p>Available to Salesforce admins by default.</p>
              <p style="margin-bottom:0;">For other users, View Setup</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d168452e65 ">To deactivate actions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d168452e65 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

You can deactivate invocable actions by using API Catalog.

1. If there are agent actions associated with the invocable actions for Apex REST, Apex AuraEnabled, and Heroku APIs, remove the associated agent actions. See [Deactivate Agent Actions](https://help.salesforce.com/s/articleView?id=platform.api_catalog_deactivate_actions.htm&release=264.0.0&type=5).
2. From Setup, in the Quick Find box, enter API Catalog, and then select API Catalog.
3. Select the API or API version that you want to deactivate actions for.
4. Click **Activate Actions**.
5. Select the **Operations** tab.
6. Deselect the operations for actions that you want to deactivate.
7. Click **Update**.

## Deactivate Agent Actions

To deactivate agent actions that you activated through MuleSoft API annotations, remove the API or API version from API Catalog. See [Remove APIs from API Catalog](https://help.salesforce.com/s/articleView?id=platform.api_catalog_remove_apis.htm&release=264.0.0&type=5 "You can remove entire APIs from API Catalog for all supported sources. You can also remove specific MuleSoft API versions. Keep your catalog current to use the latest APIs, including their associated actions.").

To deactivate agent actions for Apex, AuraEnabled, and Heroku API actions that you activated through API annotations, remove the actions from agents. See [Agent Actions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions.htm&type=5&language=en_US).