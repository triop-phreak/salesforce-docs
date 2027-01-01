---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b6c5a0d1117e93cb2db40660699e9057a5a443a3ab7aada92b58cfd65eac3dd
title: 21.4 Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_21_4_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_21_4_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b43a61d340cca3896534d394de05d638a96f9fc0e416a7ae63e3b8504395763b
description: The B2C Commerce 21.4 release occurs March 18 through April 20, 2021.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# 21.4 Release

The B2C Commerce 21.4 release occurs March 18 through April 20, 2021.

Stay current with all the important B2C Commerce product updates by reviewing the release notes! For a closer look at the features and enhancements in this release, watch the [21.4 Product Release Preview](https://salesforce.vidyard.com/watch/UGpmtcbqDdvSdRfcBtV2Ta?) video or [download](https://org62.my.salesforce.com/sfc/p/#000000000062/a/3y000000gYek/H2Uj2uK9xtqyzYdDPZio2eRY8fAITcHqxo7FNfI4Rjs) a PDF of the Preview.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note Find Bug Fix Information in Salesforce Known Issues

Information about customer-reported issues and notifications about bug fixes is now published in [Salesforce Known Issues](https://trailblazer.salesforce.com/issues). It’s the place for information about customer-reported issues across Salesforce products. You can view the status of an issue and subscribe to notifications. The B2C Commerce Release Notes continue to provide information about new features and major feature enhancements.

- **[Render a JSON View of a Page Designer Page](https://help.salesforce.com/s/articleView?id=commerce.rn_pd_json_view_b2c_21_4_w8906864_la.htm&release=264.0.0&type=5)**  
    You can expose the data assembled by a Page Designer page and its components in JSON format. A JSON version of a page is easier to expose to external services for native mobile apps or custom heads.
- **[Check the Syntax of Your Steptypes JSON File](https://help.salesforce.com/s/articleView?id=commerce.rn_stetypes_schema_b2c_21_4_w8901002_la.htm&release=264.0.0&type=5)**  
    The `steptypes.json` file describes custom job steps. You can now access a `steptypes.schema` file to make sure that your `steptypes.json` file is using correct syntax.
- **[API Class dw.util.Bytes Extended to Improve Interaction with ECMAScript 6](https://help.salesforce.com/s/articleView?id=commerce.rn_typed_arrays_b2c_21_4_w8920087_la.htm&release=264.0.0&type=5)**  
    The `dw.util.Bytes` class is now more compatible with the JavaScript typed array features introduced with compatibility mode 21.2.
- **[Cookie Names with Invalid Characters in Custom Code Cause Errors](https://help.salesforce.com/s/articleView?id=commerce.rn_cookie_names_b2c_21_4_w9042535_la.htm&release=264.0.0&type=5)**  
    Our servlet container is now upgraded to implement Java Servlet specification 4.0, which has stricter rules for cookie names. Any use of invalid characters in a cookie name, as described in RFC6265, which references RFC2068, now causes an exception.