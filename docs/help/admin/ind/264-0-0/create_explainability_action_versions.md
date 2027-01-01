---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6f0db35cdf10e2fa7820ae4ebcda330d4fc889d8f6a9c169393b10d5d3a9efb
title: Create Explainability Action Versions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_explainability_action_versions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_explainability_action_versions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffd9754a162ebfdc6a3a531158486049addd9e69dcaf4a445c147c00ee385e87
description: Define and store versions of the explainability actions used by business rules that use Decision Explainer.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Explainability Action Versions

Define and store versions of the explainability actions used by business rules that use Decision Explainer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Decision Explainer is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4778e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4778e72 ">To create explainability action versions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4778e72 ">Decision Explainer Service Access </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Decision Explainer, and then select **Explainability Action Version**.
2. Click **New Explainability Action Version**.
3. Enter a label for the version.
4. To make the version available for use, select **Active**.
5. For Explainability Action Definition, click ![Search icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/search_decision_explainer_icon.png), and select the explainability action definition for which you’re creating a version.
6. Optionally, enter a description.
7. Save your changes.