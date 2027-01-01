---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8aa0a3bd048f2d539a49f8f1ebc087f030669ea86a08b8eccaf183e7e2e7059
title: Log In to the Field Service Mobile App with Deep Links
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_mobile_deep_links.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_mobile_deep_links.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a806848df58b3f38cc01e76f52ae8a8690362c249d9f4c8c198a7dfd1faf2fda
description: Use a deep link so contractors open the Field Service mobile app with the login URL already set.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Log In to the Field Service Mobile App with Deep Links

Use a deep link so contractors open the Field Service mobile app with the login URL already set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Deep linking sets the login URL and shortens onboarding for contractors. Users tap the link and enter their login credentials. They open the Field Service mobile app without typing a long URL.

For a reliable deep link:

- Create a short server name, such as `employee`, using only letters and numbers.
- Enter the site host without `http` or `https`.
- Test the link before you share it. Some apps open only links that use http.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_example.png)

Example

This link adds a connection to a server and saves that server in the **Change Server** list. Give users this link so they can log in without repeated attempts.

`com.salesforce.fieldservice://v1/login/<server_name>/<server_url>`

This example sets the login URI, sends users to `https://my.site.com/contractor/login`, and saves the login record in the **Change Server** list as `employee`.

`com.salesforce.fieldservice://v1/login/employee/my.site.com/contractor/login`