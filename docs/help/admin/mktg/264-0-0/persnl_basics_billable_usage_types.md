---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d71386c255b6daaabf6526deda1540bd9f0863ba0204bdd2a490c077b854232
title: Billable Usage Type for Salesforce Personalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_basics_billable_usage_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_basics_billable_usage_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cff52fe4c31e360c1835fbdbc5c1e6f1c7e86fe60bcd8d8161894393e6936609
description: Depending on the product add-ons you own, using Salesforce Personalization features can impact Personalization Credit or Flex Credit consumption. For more information on how usage is billed, refer to your contract or contact your account executive.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Billable Usage Type for Salesforce Personalization

Depending on the product add-ons you own, using Salesforce Personalization features can impact Personalization Credit or Flex Credit consumption. For more information on how usage is billed, refer to your contract or contact your account executive.

## Usage Type

Personalization has two usage types. Depending on the licenses or add-ons you own, credits are consumed differently for each usage type.

This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org's usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US).

When you use Real-Time Personalization, billing is based on different factors. See [Billing Types for Real-Time Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_basics_billing_realtime.htm&release=264.0.0&type=5 "Real-time services from Data 360 and Salesforce Personalization bill consumption based on monthly unique visitors (MUVs) and real-time interactions (RTIs). Credits for these two billing types are available as a single add-on: Real-Time Personalization - MUVs (100K).")

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25.380710659898476%">
          <col style="width:25.380710659898476%">
          <col style="width:49.23857868020304%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24000e65">Usage Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24000e68">Credits Consumed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24000e71">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d24000e65 ">Personalization Decision</td>

            <td data-label="Credits Consumed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24000e68 ">Personalization Credits</td>

            <td data-label="Description" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d24000e71 ">Each usage type is responsible for determining who’s eligible to
              receive a personalization response using optional targeting rules. Both usage types
              are also responsible for determining what content to return in a decision response,
              for example, a set of product recommendations or a banner image. Each
              personalization point can contain multiple personalization decisions targeted at
              different sets of individuals. You can prioritize individual decisions so that if a
              person qualifies for more than one, Personalization returns only one
              decision.</td>

          </tr>
          <tr class="">
            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d24000e65 ">Personalization Decisioning</td>

            <td data-label="Credits Consumed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24000e68 ">Flex Credits</td>

          </tr>
        </tbody>
      </table>

## Personalization Billing Considerations for Marketing Cloud

When using Salesforce Personalization, keep these billing considerations in mind.

- Depending on your contract, personalization decisions consume Personalization Credits or Flex Credits.
- If you own any of these add-ons, decisions consume Personalization Credits:
    
    - Marketing Cloud Personalization+ (AMER) - LP1
    - Marketing Cloud Personalization+ (APAC) - LP1
    - Marketing Cloud Personalization+ (EMEA) - LP1
    - Salesforce Personalization - LP1
    - Salesforce Personalization Card
    
    If you don’t own any of these add-ons, your Personalization use case consumes Flex Credits.

Several features in Marketing Cloud Next are enabled by Salesforce Personalization without requiring a purchase of a Personalization add-on.

- These features consume credits within Marketing Cloud Next:
    - Personalized paths
    - Campaign Agent use of Personalized paths
    - Recommendation data providers for messaging
- Some features that are enabled by Salesforce Personalization aren’t billed. These features include:
    - Flow Path Experimentation
    - Dynamic Content Variations for Messaging

#### See Also

- [Add a Decision to a Personalization Point](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_decision_add.htm&release=264.0.0&type=5 "A decision consists of targeting rules. The personalization point uses the decision to determine whether the individual who is engaging with your website or app is eligible to receive personalization content.")
- [Data Cloud Usage and Access Changes](https://help.salesforce.com/s/articleView?id=data.c360_a_changelog_usage_and_access.htm&language=en_US)
- [Flex Credits Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&language=en_US)