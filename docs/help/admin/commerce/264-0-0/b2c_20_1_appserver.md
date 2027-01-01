---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42d87b0fc9aaa16a1b7094f262f4e3377cab3836c5ca56399158c9c0ff11a464
title: AppServer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_20_1_appserver.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_20_1_appserver.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e274d32536af8024f0fc0294a64eb5662051abe18ec654fccda72292cba70b3f
description: Review the new B2C Commerce AppServer features and enhancements in the 20.1 release.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# AppServer

Review the new B2C Commerce AppServer features and enhancements in the 20.1 release.

- **[Get Alerts When Two-Factor Authentication Not Enabled for Code Uploads](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_1_w6883136_2fa_alerts_la.htm&release=264.0.0&type=5)**  
    Business Manager now issues alerts if a production instance doesn’t disallow code uploads or a staging instance doesn’t require a client certificate to upload code. For security reasons, we request that customers disallow code uploads to production instances and require a client certificate for code uploads to staging instances. We recommend making these configuration changes as soon as possible and no later than April 1, 2020, when we mandate this configuration.
- **[Get Ready for the Google Chrome 80 Cookie Change](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_01_w6928215_enforce_https_la.htm&release=264.0.0&type=5)**  
    Google Chrome 80, scheduled to be released in February 2020, introduces a new default cookie attribute setting of SameSite=Lax. Previously, the SameSite cookie attribute defaulted to SameSite=None. Also new with Chrome 80, when SameSite is set to None, cookies must be tagged with the Secure attribute indicating that they require an encrypted HTTPS connection. Other browser vendors are expected to make similar changes soon. To get ready for the changes, enable the global security preference Enforce HTTPS. Also, test to see if client-side JavaScript code requires adjustments and to make sure that third-party integrations work as expected.
- **[Custom Object Import/Export Page Displays Correctly](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_011_w6999974_import_export_la.htm&release=264.0.0&type=5)**  
    The Custom Object Import/Export page displays as expected. Previously, if there were custom object import/export records that had been triggered from the same Business Manager module, a Technical Error page displayed. This fix addresses a Release 20.1 regression issue.
- **[Query Parameters Correctly Returned for Request.getHttpQueryString()](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_011_w6987779_query_parms_la.htm&release=264.0.0&type=5)**  
    B2C Commerce Script API `dw.system.Request.getHttpQueryString()` now correctly returns query parameters that are part of a short URL. Previously, the query parameters were not returned. This fix addresses a Release 20.1 regression issue.
- **[Exception Not Thrown When Building a To-One Relationship](https://help.salesforce.com/s/articleView?id=commerce.b2c_20_1_3_w7013739_exception_la.htm&release=264.0.0&type=5)**  
    Under some rare, specific conditions, exceptions of type `ORMMandatoryException: Can't unset mandatory to-1 relationship` were thrown if the target object didn't change. This issue has been fixed, eliminating some errors that occur when customers place orders.