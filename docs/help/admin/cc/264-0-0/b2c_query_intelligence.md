---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49573ad63ddc249bd1892dab9a1ef4547b29df9f3cefa0484f652d596990278f
title: Test a Search Query with Query Intelligence for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_query_intelligence.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_query_intelligence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8591a3914b069f9429564502cca36105ef31f65e6db2077c661b22527e555e1e
description: Run a test search phrase to understand how B2C Commerce interprets the query, evaluates relevance signals, and ranks products so that you can improve search results for your storefront. Troubleshoot why a search returns unexpected products or check the effect of synonyms and sorting rules before shoppers see them.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Test a Search Query with Query Intelligence for B2C Commerce

Run a test search phrase to understand how B2C Commerce interprets the query, evaluates relevance signals, and ranks products so that you can improve search results for your storefront. Troubleshoot why a search returns unexpected products or check the effect of synonyms and sorting rules before shoppers see them.

Your role needs the Search Query Intelligence module permission for the site.

![Enter a search query in Query Intelligence to understand and improve product search results](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_query_intelligence.png)

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Search** | **Query Intelligence**.
2. In **Enter Search Query**, enter a search phrase.
    
    For example, enter `Shoes`.
3. (Optional) Select a **Locale** and a **Sorting Rule**.
4. (Optional) To narrow the test, turn on **Advanced Search**, and then set any of these options.
    - **Category ID**
    - **Filter**
    - **Price Range**
    - **Promotion ID**
    - **Promotion Type**
    - **Show Orderable Products Only**
    - **Search Autocorrections**
    - **Enable Debug**
5. Click **Run Test**.

The results appear in two tabs. **Search Results** shows each product's rank, score, and status, and **Query Analysis** shows how search interpreted your phrase. To learn more about what each tab shows, see [Query Intelligence Results in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_query_intelligence_results.htm&release=264.0.0&type=5 "Query Intelligence shows how B2C Commerce search ranked products and interpreted a test search phrase, so that you can troubleshoot unexpected results.").

#### See Also

- [How Sorting Rules Work](https://help.salesforce.com/s/articleView?id=cc.b2c_how_sorting_rules_work.htm&release=264.0.0&type=5 "B2C Commerce Sorting rules enable you to control the presentation of search results to the customer. Use sorting rules to bring products to the attention of customers by having them appear at the top of search results. Use any attribute to sort search results or a weighted blend of multiple attributes. To blend multiple attributes, create dynamic attributes.")