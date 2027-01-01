---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c353636b1ab10aa5311f39fc427a1dcde2a6ad66f471bdc94923573e40bf111
title: Exclude Visits from Optimization in Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_eso_exclusions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_eso_exclusions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc22e9a5a714606d433d6d12477dea47ca7bbf4ef624010faa95a4e65851439f
description: Not every visit has to go through optimization and reassignment. For instance, your org could have visits that have been canceled, completed, or put on hold. Changing assignments for these visits could lead to wasted resources and other complications. So, we recommend excluding visits with certain statuses from the optimization logic.
products:
  - Health
release: "264"
---
# Exclude Visits from Optimization in Home Health

Not every visit has to go through optimization and reassignment. For instance, your org could have visits that have been canceled, completed, or put on hold. Changing assignments for these visits could lead to wasted resources and other complications. So, we recommend excluding visits with certain statuses from the optimization logic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119442e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119442e63 ">To update Field Service settings</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119442e63 ">Field Service Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, open the Field Service Admin app, and then select **Field Service Settings**.
2. Click **Optimization** and click **Logic**.
3. In the Global Optimization, In-Day Optimization, and Resource Schedule Optimization sections, select the statuses that you want to exclude from optimization.
4. Save your settings.