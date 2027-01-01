---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f8cc4354d516e73d2e03162095771c7c5ffc8d431b518a4ef426ee8b0167d0d
title: Configure Rule Libraries for Promotion Context Definitions in Loyalty Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_gpm_configure_rule_libraries.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_gpm_configure_rule_libraries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3db9a15e398acc3167e40ba21f103a33d38bff3471e399ca6005e2354384057
description: Global Promotions Management uses rule libraries to let marketing managers use context definition tags in promotion rule eligibility criteria. When creating custom tag mappings for promotions, create additional Loyalty Management mappings based on promotion requirements.
products:
  - Loyalty Management
release: "264"
---
# Configure Rule Libraries for Promotion Context Definitions in Loyalty Management

Global Promotions Management uses rule libraries to let marketing managers use context definition tags in promotion rule eligibility criteria. When creating custom tag mappings for promotions, create additional Loyalty Management mappings based on promotion requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

[Configure rule libraries for promotion context definitions](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_context_service_rule_library.htm&type=5&language=en_US).

When you create a rule library, create these additional Loyalty Management mappings based on your promotion requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52933e94">Business Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52933e97">Custom Tag Mapping Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52933e100">Context Tag</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d52933e94 ">
              <p>Promotions that use the rule library belong to a loyalty program.</p>
              <p style="margin-bottom:0;">If you’re
                creating loyalty promotions, instead of the contact tags, map these custom
                tags.</p>
            </td>

            <td data-label="Custom Tag Mapping Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52933e97 ">
              <ul>
                <li>loyaltyProgramMemberId or membershipNumber</li>

                <li>loyaltyProgramId or loyaltyProgramName</li>

              </ul>
            </td>

            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d52933e100 ">Tags that are related to the Loyalty Program and Loyalty Program Member
              objects</td>

          </tr>
        </tbody>
      </table>