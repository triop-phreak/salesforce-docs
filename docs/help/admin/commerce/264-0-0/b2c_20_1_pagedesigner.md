---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05ee760857b6d428f46e19610cb86a1565c86593d65d96c59f71433ed06ce599
title: Page Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_1_pagedesigner.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_1_pagedesigner.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 104d36e054672212e0325d2d04ebf35cc59cf94ef8dfcdd1a04157438026ba44
description: Review the new B2C Commerce Page Designer features and enhancements in the 20.1 release.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Page Designer

Review the new B2C Commerce Page Designer features and enhancements in the 20.1 release.

- **[Target a Page or Component for a Campaign or Promotion](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_1_w6879177_pd_camp_promo_la.htm&release=264.0.0&type=5)**  
    You can now assign the targeting rules of a campaign or promotion that’s already set up in Business Manager to a Page Designer page. The targeting rules for the campaign or promotion override Page Designer targeting capabilities.
- **[Create a New Page by Copying an Existing Page](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_1_w6879161_pd_page_copy_la.htm&release=264.0.0&type=5)**  
    You can now make a copy of a Page Designer page and then edit that page to create one. The copy has all the same settings and content as the original except for the Page ID. Copying a page can improve your efficiency since you don’t have to start from scratch every time you create a page.
- **[Page Designer Code No Longer Tries to Use Global Variable $A](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_011_w6898268_pd_variable_la.htm&release=264.0.0&type=5)**  
    The code that Page Designer injects into the storefront no longer tries to use the global variable `$A`. Previously, if the `$A` variable existed, the Page Designer code assumed it was part of the Aura UI framework and tried to access it.
- **[Page Designer Einstein Recommendations Pages Render As Expected](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_011_w6926302_pd_einstein_la.htm&release=264.0.0&type=5)**  
    When a Page Designer page uses `<isobject>` tags to enable Einstein recommendations, the HTML on the page renders as expected. Previously, the rendering did not produce valid HTML.