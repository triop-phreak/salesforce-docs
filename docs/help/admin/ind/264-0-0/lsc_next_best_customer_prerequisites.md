---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbb5f5f78fcfb1898e20f30bf91749065b26f250f053d514d0151b4bd0f5b805
title: Set Up the Data Required for Next Best Customer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_next_best_customer_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_next_best_customer_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bc34e9dc45320e78a0efc89b513fb6c0891179a1d5aca7e321e8f12daa499d5
description: Configure the data required to show accounts on the Next Best Customer component and support account score calculations.
products:
  - Life Sciences
release: "264"
---
# Set Up the Data Required for Next Best Customer

Configure the data required to show accounts on the Next Best Customer component and support account score calculations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31411e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31411e68 ">To configure the Next Best Customer component, actions, and scores:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31411e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31411e68 ">To create and save Lightning pages in Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31411e68 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Create Territory Account Score records for each combination of account and territory.
2. On each Territory Account Score record, update the Score Explainability Information field with the metrics and data that the Next Best Customer logic uses to calculate account scores. See [Account Scores and Rationales for Next Best Customer](https://help.salesforce.com/s/articleView?id=ind.lsc_next_best_customer_scores_rationales_mobile_app.htm&release=264.0.0&type=5 "Use the Score Explainability Information field on Territory Account Score records to define how rationales appear in the Next Best Customer component. The Score Explainability Information field stores a JSON containing the store explainability details for a Next Best Customer (NBC) score. The JSON structure allows you to show multiple reasons per category and optionally include a Salesforce chart for a visual representation of the data.").
3. To make sure that users can see the recommended accounts in their territories, grant access to Territory Account Score records in one of these ways.
    - Share Territory Account Score records with users manually.
    - [Create owner-based sharing rules](https://help.salesforce.com/s/articleView?id=platform.security_sharing_rules_owner.htm&language=en_US) for Territory Account Score. To specify which users’ records are shared and the users who get access to the data, select **Territories**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note To maintain the accuracy of distance-based sorting within the Top Next Best Customers component, ensure geolocation data is captured for all accounts.