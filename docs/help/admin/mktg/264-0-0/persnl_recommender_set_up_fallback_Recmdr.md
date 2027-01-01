---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c6a3d8fe7e5ee5d926b4e9a816eb0c48a6a0d57c0c5f4c538ef5f939e5e30d6
title: Set Up a Fallback Recommender
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_recommender_set_up_fallback_Recmdr.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_set_up_fallback_Recmdr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99dd57598a7daee7d1ea5ff96aa0af3f9ea578394bfc75d7635d85e853cf464a
description: Select a fallback recommender to use when your recommender doesn’t return sufficient recommendation items. If restrictive filters or insufficient data prevent a recommender from returning sufficient items, Salesforce Personalization uses the fallback recommender to fill the remaining slots.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Set Up a Fallback Recommender

Select a fallback recommender to use when your recommender doesn’t return sufficient recommendation items. If restrictive filters or insufficient data prevent a recommender from returning sufficient items, Salesforce Personalization uses the fallback recommender to fill the remaining slots.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d14701e40">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14701e40 ">To configure recommenders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14701e40 ">Change and Edit Recommenders</td>

          </tr>
        </tbody>
      </table>

Fallback recommenders can’t guarantee a full set of recommendations in the following scenarios:

- The fallback recommender has restrictive filters.
- The fallback recommender doesn't have sufficient information.
- The underlying system is not reachable.

1. On the Recommenders page, open the recommender that you want to add a fallback recommender to, and click **Edit**.
2. Turn on fallback recommender.
3. Select a fallback recommender.
    
    The menu lists only the recommenders that share the same data space, item data graph, and profile data graph as the primary recommender. Additionally, the recommenders must complete at least one successful training session.