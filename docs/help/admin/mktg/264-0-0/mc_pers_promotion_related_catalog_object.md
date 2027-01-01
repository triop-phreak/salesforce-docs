---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c32a2e81e55aa619d067cfde0f67f3384b828a6e0ebcf808d44ede1ee143f57
title: Create a Related Catalog Object for a Promotion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_promotion_related_catalog_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_promotion_related_catalog_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 768005f2418f0f60482cec60361004ccffec20b3a06e7da91c36f0c1e30637f9
description: Use related catalog objects to track and measure customer affinities across item types in your catalog. Related catalog objects provide Einstein Decisions with data about the promotion to improve the quality of its decisioning. Related catalog objects are optional in promotions, but they’re recommended for providing more accurate recommendations.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Create a Related Catalog Object for a Promotion

Use related catalog objects to track and measure customer affinities across item types in your catalog. Related catalog objects provide Einstein Decisions with data about the promotion to improve the quality of its decisioning. Related catalog objects are optional in promotions, but they’re recommended for providing more accurate recommendations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42608e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42608e38 ">To add related catalog objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42608e38 ">A role with Catalog Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

After you’ve created a related catalog object, you can select the object when creating or editing a promotion.

1. To create a related catalog object, select **Settings** | **Catalog and Profile Objects** | **Promotion** | **Add Related Catalog Object**.
2. Save the catalog object.

#### See Also

- [Create a Promotion](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_promotion_create.htm&release=264.0.0&type=5 "Create a campaign promotion to offer special deals and promote specific products. When creating a promotion, the only required information is the name and the URL of the landing page. For a promotion to return in a campaign, you must have an asset associated with the promotion. Adding eligibility criteria, promotion attributes, and related catalog objects is recommended. A promotion attribute determines which promotions appear in a campaign. Personalization uses related catalog objects to track and measure customer affinities across item types in your catalog.")
- [Einstein Decisions](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_einstein_decision.htm&release=264.0.0&type=5 "When a user views a promotion on your website, Marketing Cloud Personalization captures the user's context—including whether they’re a returning visitor, the device they’re using, and other information that provides insight into that user. Einstein Decisions, Personalization’s machine learning approach for next-best-offer decisioning, uses that context to predict the value of showing a specific offer to a particular user.")