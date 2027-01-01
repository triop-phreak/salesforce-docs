---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a07235ba6c230a1ae12ff9aa8135640f2b2c2ef25962ee0c11fa93141a18b54
title: 23.2 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_23_2_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_23_2_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 291f2bdf8079ee85f6fc03e3bbbfc3fb47b67abc0b316f9cb074793adfe02a8c
description: The B2C Commerce 23.2 release occurs Jan. 17, 2023 through Feb. 21, 2023.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 23.2 Release

The B2C Commerce 23.2 release occurs Jan. 17, 2023 through Feb. 21, 2023.

Stay current with all the important B2C Commerce product updates by reviewing the release notes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Improved Page Designer Structure and Usability](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_page_designer_page_structure.htm&release=264.0.0&type=5)**  
    The Page Designer page structure in the canvas editor has been redesigned. The asset hierarchy outlines all the assets on your page. The visual connection between what is selected in the canvas and its location in the page structure is also improved.
- **[Move Components in Page Designer More Easily](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_page_designer_drag_functionality.htm&release=264.0.0&type=5)**  
    Dragging components in Page Designer is now more intuitive. Know exactly where you can place a component. And after you drop a component and refresh the page, the component remains in focus and highlighted until another selection is made in the canvas.
- **[Save and Return to the Same Canvas Location in Page Designer](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_page_designer_page_reset.htm&release=264.0.0&type=5)**  
    When you save a canvas action in Page Designer, you’re now returned to the same canvas location after the page reloads. Previously, you were returned to the top of the canvas.
- **[Do More with VAT Calculation Method for Taxation](https://help.salesforce.com/s/articleView?id=commerce.rn_vat_calculation_method.htm&release=264.0.0&type=5)**  
    B2C Commerce now supports tax calculation and rounding based on tax groups. You can now calculate tax and use rounding based on tax groups. The calculation method uses a new Tax Rounding Level site preference called Group. The tax groups are exposed via OCAPI and Script API to support customization.
- **[Fine-Tune Your Site’s Regional Settings](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_fine_tune_locales.htm&release=264.0.0&type=5)**  
    You now have full control in Business Manager over all parameters used for converting numbers and dates into strings. Use the new Format Symbols tab and regional parameters to add Locale details.
- **[Access Page Designer with SCAPI](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_scapi_shopper_experience_api.htm&release=264.0.0&type=5)**  
    You can now use the Shopper Experience SCAPI API to add content created in Page Designer to your B2C Commerce headless implementation. Use the SCAPI Shopper Experience API to look up page information for pages created in Page Designer. The Shopper Experience API responses include:
- **[Set Up Payments for Immediate or Future Payment Capture](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_payments_script_api_update.htm&release=264.0.0&type=5)**  
    You can use the SalesforcePaymentRequest script API to set immediate or future payment captures. Use this method to override the site-level payment settings and gain greater flexibility over how payments are captured.
- **[Enjoy Faster eCDN Zone Load Times](https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_faster_ecdn_zone_load_times.htm&release=264.0.0&type=5)**  
    The Business Manager Embedded CDN (eCDN) page is now more efficient with faster zone load times. For B2C Commerce Instances with large numbers of zones, the eCDN page now loads up to ten times faster.