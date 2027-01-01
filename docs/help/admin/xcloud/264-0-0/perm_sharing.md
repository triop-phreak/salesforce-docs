---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9159aec3adfc819b0b35de1410d0d06d8b94e3ef01761337af0237dcdaa02cb3
title: Sharing Rules in Loyalty Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/perm_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.perm_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71e49a78a0f3bb811eca286e09c35158721647e826c32848432ff3bf129cddd9
description: Using sharing rules, you can share and control access to loyalty records for users in the public groups or roles.
products:
  - Loyalty Management
release: "264"
---
# Sharing Rules in Loyalty Management

Using sharing rules, you can share and control access to loyalty records for users in the public groups or roles.

The sharing model provides default access to some of the loyalty objects in the application. You can base a sharing rule on record ownership or other criteria. After you select which records to share, you define which groups or users to extend access to and their access level. Based on your business needs, you can use sharing rules to assign Read-Only or Read and Write access to Loyalty Management records. For more details, refer to [Sharing Rules Help](https://help.salesforce.com/articleView?id=security_about_sharing_rules.htm&type=5&language=en_US).

The table lists some of the top-level objects that provides default access to the Loyalty Management objects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6353e47">Top-Level Object Sharing Model</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6353e50">Default Access to Objects</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Top-Level Object Sharing Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d6353e47 ">LoyaltyProgram</td>

          <td data-label="Default Access to Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d6353e50 ">
            <ul>
              <li>LoyaltyProgram</li>

              <li>LoyaltyTierGroup</li>

              <li>LoyaltyProgramCurrency</li>

              <li>LoyaltyTier</li>

              <li>PromotionMarketSegment</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Top-Level Object Sharing Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d6353e47 ">LoyaltyProgramPartner</td>

          <td data-label="Default Access to Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d6353e50 ">
            <ul>
              <li>LoyaltyProgramPartner</li>

              <li>LoyaltyPartnerProduct</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Top-Level Object Sharing Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d6353e47 ">LoyaltyProgramMember</td>

          <td data-label="Default Access to Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d6353e50 ">
            <ul>
              <li>LoyaltyAggrPointExprLedger</li>

              <li>LoyaltyProgramMember</li>

              <li>LoyaltyMemberTier</li>

              <li>LoyaltyMemberCurrency</li>

              <li>LoyaltyProgramMbrPromotion</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Top-Level Object Sharing Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d6353e47 ">BenefitType</td>

          <td data-label="Default Access to Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d6353e50 ">
            <ul>
              <li>BenefitType</li>

              <li>Benefit</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Top-Level Object Sharing Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d6353e47 ">VoucherDefinition</td>

          <td data-label="Default Access to Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d6353e50 ">VoucherDefinition</td>

        </tr>
      </tbody>
    </table>