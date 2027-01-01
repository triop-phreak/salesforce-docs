---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 499c8c407b016477190865948e50e9dc6a4dc38507c9d557dbfe5fe60a1bf278
title: Create a Deep Clone Action or Button for the Products Page Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_a_deep_clone_action_or_button_for_the_products_page_layout_608626.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_a_deep_clone_action_or_button_for_the_products_page_layout_608626.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a6ca2bb30bdb70237d441796dae031bc1b40698091e622850e3936434cb05a7
description: You can add or create an action or button to the page layout to enable users to clone a product by clicking a button on the Product page.
products:
  - Insurance
release: "264"
---
# Create a Deep Clone Action or Button for the Products Page Layout

You can add or create an action or button to the page layout to enable users to clone a product by clicking a button on the Product page.

1. Go to **Setup > Object Manager > Product > Buttons, Links, and Actions**.
2. Click **New Button or Link**.
3. Enter a **Label** and a **Name**.
4. Select **Detail Page Button** in **Display Type** (what kind of button or link you want) and a **Behavior**.
5. In **Content Source**, select **Visualforce Page**.
6. In **Content**, select **InsuranceProductCloner \[vlocity\_ins\_\_InsuranceProductCloner\]**.
7. Click **Save**.