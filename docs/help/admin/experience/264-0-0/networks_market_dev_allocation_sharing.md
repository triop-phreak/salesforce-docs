---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1fa85b85d6cd9735c13aecc3c17897fbec3b6f5c400dae8d3a1b3d3a27a9bf3
title: Share Partner Fund Allocations with the CAM
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_market_dev_allocation_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_market_dev_allocation_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd44db608fe88dc5a3f8701a3efafe3dd7799f2ba2356d0621964c8a7030231e
description: "Create two sharing rules: one for the channel account manager (CAM) and one for the partner user."
products:
  - Experiences
release: "264"
---
# Share Partner Fund Allocations with the CAM

Create two sharing rules: one for the channel account manager (CAM) and one for the partner user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95987e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95987e70 ">To create sharing rules</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95987e70 ">Manage Sharing</td>

          </tr>
        </tbody>
      </table>

If you have a Partner License and have enabled Experience Cloud sites, Market Development Fund objects are available in your org.

Create two sharing rules to grant the appropriate access to partner fund allocations for channel account managers and partner users.

1. From Setup, enter Sharing in the Quick Find box, then select **Sharing Settings**.
2. Click **New** under **Partner Fund Allocations** | **Sharing Settings**.
3. Enter your rule information for your channel manager.
4. Save your sharing rule.
5. Create a sharing rule for your partner users as well.