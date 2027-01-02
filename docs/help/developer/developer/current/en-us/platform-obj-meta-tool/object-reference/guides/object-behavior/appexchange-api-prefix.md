---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2965772ce45e2b8bfe5fb3b8f87e81a4609672b501f5254961352cd14c22b1c5
title: AppExchange Object Prefixes and the API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/guides/object-behavior/appexchange-api-prefix.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/guide/appexchange-api-prefix.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49c34871d17b5033168a9613dce25227cb1e2e8a52bbba405795674e44be9ce0
products:
  - Salesforce Platform
---

# AppExchange Object Prefixes and the API

If you have an unmanaged package and a managed package version becomes available, the API names of custom fields, custom objects, and Scontrol objects in the package change. A namespace prefix is added to each component to make it unique: `name__c` becomes `prefix__name__c`. To move from an unmanaged package to a managed package version of the same application, export your data, uninstall the old package, and install the new package. Then review the name changes and import your data with the relevant mapping. For details, see the [ISVforce Guide](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_packaging_guide.pdf).
