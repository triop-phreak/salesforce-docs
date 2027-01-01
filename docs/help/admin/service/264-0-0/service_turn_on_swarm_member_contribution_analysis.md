---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 000ea8535a381591cd414c83635df9751e13c68b350c5f5c1c1dc78430f41cb8
title: Turn On Swarm Member Contribution Analysis
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_turn_on_swarm_member_contribution_analysis.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_turn_on_swarm_member_contribution_analysis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6879d19c22ac28bc5d8ecf4b3f59e92460c2a4528db7536c3290721c3bd67b2c
description: "To enable Einstein to suggest a contribution tier for each swarm member when an agentic swarm closes, turn on Contribution Analysis. If you turn on Contribution Analysis and your org doesn't have any tier values yet, Salesforce adds the default contribution tier values: Primary Contributor, Contributor, and Observer. Salesforce doesn’t change existing tier values."
products:
  - Service Cloud
release: "264"
---
# Turn On Swarm Member Contribution Analysis

To enable Einstein to suggest a contribution tier for each swarm member when an agentic swarm closes, turn on Contribution Analysis. If you turn on Contribution Analysis and your org doesn't have any tier values yet, Salesforce adds the default contribution tier values: Primary Contributor, Contributor, and Observer. Salesforce doesn’t change existing tier values.

### Required Editions

 
| Available in | Editions |
| --- | --- |
| Lightning Experience | Enterprise, Performance, Unlimited, and Developer editions with Agentic Swarming and Einstein generative AI |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d199693e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199693e72 ">To turn on Contribution Analysis:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199693e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in Quick Find, enter Swarming, and then select **Swarming**.
2. Under **Set Up Agentic Swarming in Slack**, turn on **Get Swarm member Contribution Analysis**.
    
    ![Get Swarm member Contribution Analysis toggle in Swarming setup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/service_turn_on_swarm_member_contribution_analysis.png)

#### See Also

- [_Salesforce Help_: Default Contribution Tiers](https://help.salesforce.com/s/articleView?id=service.service_default_contribution_tiers.htm&release=264.0.0&type=5 "Contribution Analysis comes with three default tiers. Tiers describe the kind of contribution a member made. They aren't scores or rankings. Several members in a swarm can share the same tier.")