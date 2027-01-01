---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24c2e5eb1bdeb693ecd8630011d095cb2dddb452cb645670d0c3ca6e7f99907d
title: B2C Commerce Einstein Data Sources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_einstein_and_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_and_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0062d65af9af8fed1a3e968c754e07b042f75817a00d83afcb3816f400c21cf8
description: B2C Commerce Einstein uses catalog, order, and clickstream data to personalize the storefront.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Commerce Einstein Data Sources

B2C Commerce Einstein uses catalog, order, and clickstream data to personalize the storefront.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

B2C Commerce Einstein uses machine-learning models to personalize the storefront. The models analyze data from three sources:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d256497e42">Data Source</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d256497e45">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Data Source" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d256497e42 ">Catalog</td>

          <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d256497e45 ">
            <p style="margin-bottom:0;">To collect product information from your catalog, <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_configure_einstein_deployment.htm&amp;release=264.0.0&amp;type=5" title="Schedule catalog and order feeds on your production instance so B2C Commerce Einstein can train on your product and order data before you use its features.">run a catalog feed</a> against your production
              instance.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Source" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d256497e42 ">Orders</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d256497e45 ">
            <p style="margin-bottom:0;">To collect order information from your storefront, <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_configure_einstein_deployment.htm&amp;release=264.0.0&amp;type=5" title="Schedule catalog and order feeds on your production instance so B2C Commerce Einstein can train on your product and order data before you use its features.">run an order feed</a> against your production
              instance.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Source" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d256497e42 ">Clickstream</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d256497e45 ">
            <p>Einstein automatically collects clickstream data from your site in real time
              by using pixel tracking. You don't need to do anything to collect this
              data.</p>
            <p>Einstein automatically tracks these activities:</p><a name="b2c_einstein_and_data__ul_xdl_fwq_cmb"><!-- --></a>
            <ul id="b2c_einstein_and_data__ul_xdl_fwq_cmb">
              <li>Product View</li>

              <li>Add To Cart</li>

              <li>Finish Checkout</li>

              <li>View Recommendation</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

Einstein uses the collected data to:

- Personalize recommendations.
- Personalize search results and category grid sorting.
- Identify new search synonyms.
- Analyze shopper baskets to identify products commonly purchased together.
- Provide shoppers with type-ahead search guidance, recent personal searches, and popular storefront searches.

#### See Also

- [Einstein Data Usage by Feature](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_data_usage_features.htm&release=264.0.0&type=5 "As an Einstein customer, it is important for you to know what data is being used in B2C Commerce and B2B Commerce products. These tables list the data that is used by each feature.")
- [B2C Commerce Einstein Privacy and Consent](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_privacy_and_consent.htm&release=264.0.0&type=5 "Set the default tracking preference for your site, and review how opting out of tracking changes each B2C Commerce Einstein feature.")