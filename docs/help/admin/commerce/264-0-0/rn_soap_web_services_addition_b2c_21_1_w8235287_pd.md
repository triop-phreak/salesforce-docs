---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85a7ad12f513db581f65d0130b467e21ef37d5a76490a11d4328bb8cfa516e5b
title: SOAP Web Services List Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_soap_web_services_addition_b2c_21_1_w8235287_pd.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_soap_web_services_addition_b2c_21_1_w8235287_pd.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab30997d66739cac96b28ab77116ce8123438ea153f61bb87910dbf7f29493b0
description: If you use the Web references package to call SOAP-based web services, we recommend that you migrate to the Webreferences2 package. To help make this migration easier, a new property enables the Web references2 package to generate list types as arrays instead of as lists. Arrays are the default list type for the Web references package. Lists are the default list type for the Webreferences2 package.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# SOAP Web Services List Types

If you use the Web references package to call SOAP-based web services, we recommend that you migrate to the Webreferences2 package. To help make this migration easier, a new property enables the Web references2 package to generate list types as arrays instead of as lists. Arrays are the default list type for the Web references package. Lists are the default list type for the Webreferences2 package.

How: To let the Webreferences2 package know you want to generate arrays instead of lists, set `collectionType=indexed` in the `<wsdl_name>.wsdl.properties` properties file where `<wsdl_name>` is the name of the corresponding WSDL file. For more information, see [SOAP Web Services](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-webservices.html).

Where: This change is recommended for all Salesforce B2C Commerce implementations as of the 21.1 release.