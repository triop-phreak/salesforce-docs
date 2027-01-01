---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a70cab6e7c03764b67ad938e656ef0976bb0fb7f26ed7cae937ab283c3eabb4
title: Create a Usage Commitment Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_create_usage_commitment_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_create_usage_commitment_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80ed1225e9a273285c722c9f29e7585a36b3ac1648d0367bae9b79ffc263e61a
description: Define the set of rules that determine how commitments are applied to a usage resource.
products:
  - Revenue Cloud
release: "264"
---
# Create a Usage Commitment Policy

Define the set of rules that determine how commitments are applied to a usage resource.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d236625e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d236625e74 ">To create usage commitment policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d236625e74 ">Usage Management Designer</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Usage Commitment Policies**.
2. Click **New**.
3. Enter a name for the policy.
4. Select a value that indicates the rate applicable after the initial commitment is fulfilled.
    
    |  |  |
    | --- | --- |
    | Bounded Object Rate | Bill overage at the rate defined on the object bound to the line item. Ideal when the commitment has a discounted rate and consumption over the commitment has a separately defined rate. |
    | Lowest Commitment Rate | Bill overage at the lowest negotiated commitment rate after the customer consumes beyond the committed quantity. Ideal for a single unified tier structure where the commitment and overage rates are identical. |
5. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

- **Bounded Object Rate**: A customer purchases a mobile data plan. The first 10 GB is included in their commitment at $1 per GB, which is the committed rate. If they consume 12 GB, the extra 2 GB is billed at the anchor product rate of $15 per GB. The $15 per GB rate is the standard retail rate on the bound asset. This model suits plans where committed usage is discounted, but overage carries a higher rate.
- **Lowest Commitment Rate**: A customer purchases a cloud storage product with a standard rate of $10 per GB. They commit to 1,000 GB at a discounted rate of $8 per GB. If they consume 1,200 GB, the extra 200 GB is also billed at $8 per GB. Use the Lowest Commitment Rate when you want one consistent rate across both committed consumption and overage.

#### See Also

- [Create a Usage Overage Policy](https://help.salesforce.com/s/articleView?id=ind.um_create_usage_overage_policy.htm&release=264.0.0&type=5 "Define the set of rules that determine how units consumed beyond the granted limit are managed for a usage resource.")
- [Commitment Product Drawdowns](https://help.salesforce.com/s/articleView?id=ind.um_commitment_product_drawdowns.htm&release=264.0.0&type=5 "In a commitment product, the customer commits to consuming a specific quantity, token amount, or monetary spend in exchange for discounted rates. Commitments are applied by associating the commitment product with an anchor product.")