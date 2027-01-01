---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 760e44df49c0d91544faa97fee0520758956c264f53932633d20e75f275b6dd2
title: Update ChangesAllowed in OrderItems
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_update_changesallowed_in_orderitems.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_update_changesallowed_in_orderitems.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c193ec79d0d68f7fbb092eb640bbb059dd3bd54e63bc93d2f05fdae5b290f9b7
description: When you upgrade an org to Winter ‘20 from a release prior to Communications, Media, and Energy Summer '18, the old order products do not support the same functionality because Salesforce defaults these fields to False. The Update ChangesAllowed in OrderItems job sets the IsChangesAllowed__c field value to true for all OrderItem records that belong to an order with a status of Draft.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Update ChangesAllowed in OrderItems

When you upgrade an org to Winter ‘20 from a release prior to Communications, Media, and Energy Summer '18, the old order products do not support the same functionality because Salesforce defaults these fields to False. The Update ChangesAllowed in OrderItems job sets the IsChangesAllowed\_\_c field value to true for all OrderItem records that belong to an order with a status of Draft.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d133734e32">
            <p style="margin-bottom:0;">Applies to</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d133734e38">
            <p style="margin-bottom:0;">Upgrades from before ​Salesforce Industries
              Communications, Media, and Energy
              Summer '18 release to Winter
              '20 release</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d133734e32 ">
            <p style="margin-bottom:0;">Apex Name</p>
          </td>

          <td data-label="Upgrades from before ​Salesforce Industries Communications, Media, and Energy Summer '18 release to Winter '20 release" class="slds-cell-wrap" style="vertical-align:top;" headers="d133734e38 ">
            <p style="margin-bottom:0;">
              <span class="apiname">UpdateIsChangesAllowedJob</span>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d133734e32 ">
            <p style="margin-bottom:0;">Where to Run this Job</p>
          </td>

          <td data-label="Upgrades from before ​Salesforce Industries Communications, Media, and Energy Summer '18 release to Winter '20 release" class="slds-cell-wrap" style="vertical-align:top;" headers="d133734e38 ">
            <p style="margin-bottom:0;">Upgrade Jobs link on the CMT Administration tab.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d133734e32 ">
            <p style="margin-bottom:0;">Risks of Running this
              Job</p>
          </td>

          <td data-label="Upgrades from before ​Salesforce Industries Communications, Media, and Energy Summer '18 release to Winter '20 release" class="slds-cell-wrap" style="vertical-align:top;" headers="d133734e38 ">
            <p style="margin-bottom:0;">Low Risk</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d133734e32 ">
            <p style="margin-bottom:0;">When Not to Run this
              Job</p>
          </td>

          <td data-label="Upgrades from before ​Salesforce Industries Communications, Media, and Energy Summer '18 release to Winter '20 release" class="slds-cell-wrap" style="vertical-align:top;" headers="d133734e38 ">
            <p style="margin-bottom:0;">When upgrading from Summer '18 or later
              releases.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d133734e32 ">
            <p style="margin-bottom:0;">When to Run this Job</p>
          </td>

          <td data-label="Upgrades from before ​Salesforce Industries Communications, Media, and Energy Summer '18 release to Winter '20 release" class="slds-cell-wrap" style="vertical-align:top;" headers="d133734e38 ">
            <p style="margin-bottom:0;">When upgrading from releases earlier than Summer
              '18 .</p>
          </td>

        </tr>
      </tbody>
    </table>