---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3910d654917b62be1cb5cd6c2954a09efb9de9dbc5a53238722736cdc639da27
title: Backward Compatibility
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/sforce-api-console-backward-compatibility.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-backward-compatibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c223cac2ddec6e664c75f33fc89e312828401bff65892d8c06fe1dd044daba32
products:
  - Service Cloud
---

# Backward Compatibility

Salesforce strives to make backward compatibility easy when using the Salesforce Console Integration Toolkit.

Each new Salesforce release consists of two components:

-   A new release of platform software that resides on Salesforce systems
-   A new version of the API

The Salesforce Console Integration Toolkit matches the API version for any given release. For example, if the current version of SOAP API is 68.0, then there’s also a version 68.0 of Salesforce Console Integration Toolkit.

We maintain support for each Salesforce Console Integration Toolkit version across releases of the platform. The Salesforce Console Integration Toolkit is backward compatible in that an application created to work with a given Salesforce Console Integration Toolkit version will continue to work with that same Salesforce Console Integration Toolkit version in future platform releases.

Salesforce doesn't guarantee that an application written against one Salesforce Console Integration Toolkit version will work with future Salesforce Console Integration Toolkit versions: Changes in method signatures and data representations are often required as we continue to enhance the Salesforce Console Integration Toolkit. However, we strive to keep the Salesforce Console Integration Toolkit consistent from version to version with minimal changes required to port applications to newer Salesforce Console Integration Toolkit versions.

For example, an application written using Salesforce Console Integration Toolkit version 37.0, which shipped with the Summer ’16 release, will continue to work with Salesforce Console Integration Toolkit version 37.0 on the Winter ’17 release and on future releases. However, that same application may not work with Salesforce Console Integration Toolkit version 38.0 without modifications to the application.

