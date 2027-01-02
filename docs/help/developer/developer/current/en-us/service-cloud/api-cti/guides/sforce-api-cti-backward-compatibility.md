---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 262ad60976659b735ae85c9677dc9043a0d70350a0e9625e74e73bbcba0eedb8
title: Backward Compatibility
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-cti/guides/sforce-api-cti-backward-compatibility.md
canonical_url: https://developer.salesforce.com/docs/service/api-cti/guide/sforce-api-cti-backward-compatibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: caa19ac94a2b7eee288edb4c87b2276fafa69c2528ed0341d1a104014d5fcb3e
products:
  - Service Cloud
---

# Backward Compatibility

Salesforce strives to make backward compatibility easy when using Open CTI.

**important:** Open CTI is in maintenance mode and is scheduled for retirement in February 2028. No new features or enhancements are being added to Open CTI. Effective immediately, Open CTI is deprecated and unavailable for newly created orgs. To ensure long-term compatibility and access to the latest innovations, we recommend transitioning your development efforts to Salesforce Voice. For more information, see this [Knowledge Article](https://help.salesforce.com/s/articleView?id=005306437&type=1), [learning map](https://help.salesforce.com/s/articleView?id=service.cti_migrate_map.htm), and [developer migration guide](https://developer.salesforce.com/docs/service/api-cti/guide/migrate-cti.html).


Each new Salesforce release consists of two components:

- A new release of platform software that resides on Salesforce systems
- A new version of the API

Open CTI matches the API version for any given release. For example, if the current version of SOAP API is 66.0, then there’s also a version 66.0 of Open CTI.

We maintain support for each Open CTI version across releases of the platform. Open CTI is backward compatible in that an application created to work with a given Open CTI version will continue to work with that same Open CTI version in future platform releases.

Salesforce doesn't guarantee that an application written against one Open CTI version will work with future Open CTI versions: Changes in method signatures and data representations are often required as we continue to enhance Open CTI. However, we strive to keep Open CTI consistent from version to version with minimal changes required to port applications to newer Open CTI versions.

For example, an application written using Open CTI version 37.0, which shipped with the Summer ’16 release, will continue to work with Open CTI version 37.0 on the Winter ’17 release and on future releases. However, that same application might not work with Open CTI version 38.0 without modifications to the application.
