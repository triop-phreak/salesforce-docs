---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a58d2ec3a4ba06952b942e7212413811ac3598eb09e5e8f26ab0a8a3e5f566d4
title: Filter Active Promotions In Your Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/filter_active_promotions_tactics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.filter_active_promotions_tactics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a95fc90643f22b8fd48f0d99305f409d00dba6f3edd8ee72e5f175ce08120e0e
description: To make sure that tactics from inactive promotions don't appear when you link tactics to your claim, customize your metadata configuration.
products:
  - Consumer Goods
release: "264"
---
# Filter Active Promotions In Your Claims

To make sure that tactics from inactive promotions don't appear when you link tactics to your claim, customize your metadata configuration.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21468e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21468e66 ">To update a query condition in custom metadata:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21468e66 ">CG Cloud System Admin</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Custom Metadata Types**.
2. Next to Query Condition, click **Manage Records**.
3. Select **Base Query**.
4. In the Query Condition Detail section, click **Edit**.
5. Add Promotion\_\_r.Active\_\_c=True to the condition in the SOQL query.
    
    If you're adding to existing conditions, use AND.
6. Save your changes.

Now, you see only the tactics from active promotions when you link tactics to claims.