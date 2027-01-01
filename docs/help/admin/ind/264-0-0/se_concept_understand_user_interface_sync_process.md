---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab1cecc16524eaf3d0fecb54ce6b6547871366884444015a2e4dfb785361a54d
title: Identify Sync Errors by Using Components in Sync Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_concept_understand_user_interface_sync_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_concept_understand_user_interface_sync_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e9c0829e22e14dee79f40761e6972edbab5ed52d4bd76d45ede140998036bd7
description: Use the Sync card components such as the sync indicator to identify sync errors.
products:
  - Consumer Goods
release: "264"
---
# Identify Sync Errors by Using Components in Sync Card

Use the Sync card components such as the sync indicator to identify sync errors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
              <strong>Unlimited</strong> editions with Consumer Goods
              Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
              licenses.
            </p>
          </td>

        </tr>
      </tbody>
    </table>

- Red error message: Indicates errors during sync. The message appears after sync completion.
- Red exclamation mark: Indicates data upload or download errors during sync. During Initial Sync, the icon appears where the error occurs and remains after sync completion.
- Sync indicator within Sync card: Shows the sync status from the User cockpit of the mobile app. A red exclamation mark appears for data upload or download errors during the final sync step. A broken chain icon appears for data upload or download errors due to connection interruptions and outages during the final sync step. A red exclamation mark appears for data upload or download errors due to both data errors and no network connectivity.