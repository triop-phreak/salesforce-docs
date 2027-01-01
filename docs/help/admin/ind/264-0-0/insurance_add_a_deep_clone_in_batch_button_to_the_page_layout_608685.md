---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbc78a11a6459df0f922b7b0e9f384e526b7111f3f97bd13deae4f8718967aa9
title: Add a Deep Clone in Batch Button to the Page Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_a_deep_clone_in_batch_button_to_the_page_layout_608685.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_a_deep_clone_in_batch_button_to_the_page_layout_608685.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d22afd5e2765560a0660a603f4cfadd2d6161aa76b6e10ee322ef8492ebd9c0
description: If you have large products (dozens or hundreds of attributes, dozens or hundreds of coverages), you can add a Deep Clone in Batch button to your product layout. This button is configured to clone large products by initiating a batch job. This avoids timeout errors.
products:
  - Insurance
release: "264"
---
# Add a Deep Clone in Batch Button to the Page Layout

If you have large products (dozens or hundreds of attributes, dozens or hundreds of coverages), you can add a **Deep Clone in Batch** button to your product layout. This button is configured to clone large products by initiating a batch job. This avoids timeout errors.

1. Go to **Setup > Object Manager.**
2. Find the **Product** object.
3. Click **Page Layouts**.
4. Click the name of the Product Layout you use (probably Vlocity 108).
5. Under Salesforce Mobile and Lightning Experience Actions, click **override the global publisher layout**.
6. In the top right pane, click **Mobile & Lightning Actions**.
7. Drag the **Deep Clone in Batch** button down into the Salesforce Mobile and Lightning Experience Actions area.
8. Click **Save**.