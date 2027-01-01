---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3ca58f1d5a524e950b0a63dd4e31c7b77f69aa7d611fe378453e8c0a92f1564
title: Action Launcher for Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_service_action_launcher.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_service_action_launcher.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 106e8d6d1e1d153f1a522388f1c55e796dc182892738392b03491a8344775aa1
description: Makes it easier for customer service reps (CSRs) and account managers to find and run actions, such as updating a case or renewing a contract, from the pages where they work.
products:
  - Manufacturing
release: "264"
---
# Action Launcher for Manufacturing Cloud

Makes it easier for customer service reps (CSRs) and account managers to find and run actions, such as updating a case or renewing a contract, from the pages where they work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

## Use Case

A manufacturer's service reps switch among multiple tools to update addresses, create work orders, and open cases. Searching across pages slows each interaction. Admins can configure an Action Launcher deployment that surfaces the appropriate flow actions, OmniScript actions, and quick actions in the Service Console for Manufacturing, the Asset Service Console for Manufacturing, and other Lightning pages.

**Impact**: Give service reps and account managers one place to find and launch common actions without leaving the current record.

## Key Features

With Action Launcher, you configure what reps can do and where they can do it:

- Multiple action types: Launch flow actions, OmniScript actions, and quick actions from one component — for example, a "Renew Contract" flow next to a "Log a Case" quick action.
- Configurable deployments: Choose which objects a deployment supports, which actions reps can launch, and which always appear — so each console shows only the actions relevant to that record.
- Flexible placement: Add Action Launcher to any Lightning page and point it at a deployment — the Service Console for Manufacturing, the Asset Service Console, or a custom record page.
- Service process integration: Surface service processes built in Service Process Studio in the component, so reps start guided processes without switching apps.

Here are a few examples of actions in an action launcher deployment.

  
| Action Description | Type of Action | Record Page |
| --- | --- | --- |
| Update an address | Flow Action | Contact |
| Create a work order | Omniscript Action | Asset |
| Create a new case | Quick Action | Account |

To learn how to access action launcher, create an action launcher deployment, and types of actions, see [Action Launcher](https://help.salesforce.com/s/articleView?id=ind.the_action_launcher_component.htm&language=en_US&type=5).