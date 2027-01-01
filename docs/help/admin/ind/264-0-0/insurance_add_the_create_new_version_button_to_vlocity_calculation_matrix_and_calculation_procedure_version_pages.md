---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 505bc395e3648fb8afb3fc5f7aab1e7a35bee1dcfa06043879fed08ef4af0020
title: Add the Create New Version Button to Calculation Matrix and Calculation Procedure Version Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_the_create_new_version_button_to_vlocity_calculation_matrix_and_calculation_procedure_version_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_the_create_new_version_button_to_vlocity_calculation_matrix_and_calculation_procedure_version_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b5967a6b472f1c1d845ea9b8c6fc451f3e394616cff6f359e2a1d25ecfebfb8
description: The buttons that let you create new versions of calculation matrices and calculation procedures exist in Insurance, but they're not included in the page layouts by default.
products:
  - Insurance
release: "264"
---
# Add the Create New Version Button to Calculation Matrix and Calculation Procedure Version Pages

The buttons that let you create new versions of calculation matrices and calculation procedures exist in Insurance, but they're not included in the page layouts by default.

Your org might already have the Create New Version buttons included on Page Layouts. Check to see if it does. If it doesn't, you can add it.

1. Add the **Create New Version** button to the Vlocity Calculation Matrix Version page.
    1. From **Setup**, click the **Object Manager** tab.
    2. Click **Vlocity Calculation Matrix Version**.
    3. Click **Page Layouts**.
    4. Click **Vlocity Pricing Matrix Version Layout**.
    5. In the top panel, click **Mobile & Lightning Actions**.
    6. In the main panel, under **Salesforce Mobile and Lightning Experience Actions**, click **Override the predefined actions**.
    7. Drag **Create New Version** from the top panel down into the **Salesforce Mobile and Lightning Experience Actions** area.
    8. Save your changes.
2. Add the **Create New Version** button to the Vlocity Calculation Procedure Version page.
    1. From **Setup**, click the **Object Manager** tab.
    2. Click **Vlocity Calculation Procedure Version**.
    3. Click **Page Layouts**.
    4. Click **Pricing Procedure Version Layout**.
    5. n the top panel, click **Mobile & Lightning Actions**.
    6. In the main panel, under **Salesforce Mobile and Lightning Experience Actions**, click **Override the predefined actions**.
    7. Drag **Create New Version** from the top panel down into the **Salesforce Mobile and Lightning Experience Actions**.
    8. Save your changes.