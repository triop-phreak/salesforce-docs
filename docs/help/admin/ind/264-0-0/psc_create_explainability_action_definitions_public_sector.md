---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 301995e03e8f079a8f33025c118ae93ab6d4385c70300f01fb9cd0c8ce2930e0
title: Create Explainability Action Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_create_explainability_action_definitions_public_sector.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_create_explainability_action_definitions_public_sector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 393a12dde7298eb6a58e7479269412db31d34bae185af6116fd3fab376b28008
description: Define where the metadata for your Decision Explainer business rules are stored in Public Sector.
products:
  - Public Sector
release: "264"
---
# Create Explainability Action Definitions

Define where the metadata for your Decision Explainer business rules are stored in Public Sector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55127e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55127e60 ">To set up Decision Explainer entities:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55127e60 ">Decision Explainer Service Access</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Decision Explainer, and then select **Explainability Action Definition**.
2. Click **Explainability Action Definition**.
3. For Label, enter a name and then press Tab to autopopulate the Developer Name. For example, enter License Fee Calculation.
4. For Business Process Type, click ![Search icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/seach_icon.png) and select the business process type definition for this explainability action definition.
5. For Application Type, select the type of application for which you want to generate an explainability log. For example, select **Public Sector**.
6. For Action Log Schema Type, select the type of action log schema you want to use for the application. For example, select **Expression Set**. The default value is Other.
7. Optionally, enter a Description.
8. For Application Subtype, click ![Search icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/seach_icon.png) and select the application subtype definition for this explainability action definition.
9. Save your changes, or save them and create another explainability action definition.