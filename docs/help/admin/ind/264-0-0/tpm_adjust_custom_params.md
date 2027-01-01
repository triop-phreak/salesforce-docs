---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cf7f447200d5c3532d8549c636d29b81b409aadc9082eedf8f92833371dd2d0
title: Adjust Custom Parameters for the Filtered Tactic Selection Query
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_adjust_custom_params.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_adjust_custom_params.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e756e65830f3deb6d4954060ee7d024b768ac0fae44c465eba77b3ee5dab97a
description: Starting in Winter '26, the Filtered Tactic Selection Query includes new custom metadata records that can conflict with existing custom configurations. To prevent conflicts, manually adjust the parameter order if you customized the Link Tactics feature with additional query parameters or conditions.
products:
  - Consumer Goods
release: "264"
---
# Adjust Custom Parameters for the Filtered Tactic Selection Query

Starting in Winter '26, the Filtered Tactic Selection Query includes new custom metadata records that can conflict with existing custom configurations. To prevent conflicts, manually adjust the parameter order if you customized the Link Tactics feature with additional query parameters or conditions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28367e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28367e68 ">To update a query condition in custom metadata:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28367e68 ">CG Cloud System Admin</td>

          </tr>
        </tbody>
      </table>

To update a query parameter and query condition metadata records in custom metadata:

1. From Setup, in the Quick Find box, enter Custom Metadata Types, and then select **Custom Metadata Types**.
2. Next to Query Parameter, click **Manage Records**.
3. Locate the Exclude Closed Params parameter, and then click **Edit**.
4. Set Parameter Order to the next sequential number after your highest custom parameter order.
    
    For example, if your highest custom order is 15, enter 16. If you don't have custom parameters, keep the default value of 14.
5. Save your changes.
6. Next to Query Condition, click **Manage Records**.
7. Locate the Exclude Closed parameter, and then click **Edit**.
8. In Condition Text, replace all occurrences of {14} with the Parameter Order value from Step 4.
    
    For example, change (Status\_\_c NOT IN ({14}) AND Promotion\_\_r.Phase\_\_c NOT IN ({14})) to (Status\_\_c NOT IN ({16}) AND Promotion\_\_r.Phase\_\_c NOT IN ({16})).
9. Save your changes.