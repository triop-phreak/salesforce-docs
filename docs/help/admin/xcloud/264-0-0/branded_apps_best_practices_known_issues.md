---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7982f36bc38092de5c53372132d68cb843f000f97d1fc222394496eff3e30d73
title: Known Issues and Limitations for Mobile Publisher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_best_practices_known_issues.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_best_practices_known_issues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7a3de3064e7dcf11294882ec91b79a1deb8bffdcd448bef5db41b98e965acd9
description: Learn about known issues for Mobile Publisher.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Known Issues and Limitations for Mobile Publisher

Learn about known issues for Mobile Publisher.

- You can’t identify and send email notifications to Mobile Publisher admins. Email notifications go to all your system admins.
- You can create hyperlink formula fields for iOS and Android. But Android doesn’t support:
    
    - `HYPERLINK("[https://salesforce.com](https://salesforce.com/)", "Salesforce")`
    - `HYPERLINK("[https://salesforce.com](https://salesforce.com/)", "Salesforce", "_blank")`
    
    Android does support:
    
    - `HYPERLINK("[https://salesforce.com](https://salesforce.com/)", "Salesforce", "_self")`
    
    See [Tips for Working with Hyperlink Formula Fields](https://help.salesforce.com/articleView?id=platform.tips_for_using_hyperlink_formula_fields.htm&type=5&language=en_US) for more information.