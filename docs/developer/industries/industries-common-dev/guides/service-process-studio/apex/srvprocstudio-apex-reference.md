---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac7d2442a51bffc7ce30af245485668464eaf925a418f1b8144b87217912636b
title: Apex Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/service-process-studio/apex/srvprocstudio-apex-reference.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/srvprocstudio-apex-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8046b9ca2fe7c264e55d1a0e93ac445ec0c7a97e19e4a5ac057256b78d0dc29
products:
  - Industry Solutions
---

# Apex Reference

This Apex reference goes into detail about the built-in Apex `ConnectApi` classes and interfaces.

For Apex-related objects and SOAP API calls, see [Objects and SOAP API Calls and Headers for Apex](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/soap-apex.htm) in the _SOAP API Developer Guide_.

- **[ConnectApi Namespace](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-namespace-connectapi.md)**

  The `ConnectApi` namespace (also called Connect in Apex) provides classes for accessing the same data available in Connect REST API. Use Connect in Apex to create custom experiences in Salesforce.

- **[industriesintegrationfwk Namespace](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-namespace-industriesintegrationfwk.md)**

  The `industriesintegrationfwk` namespace provides interfaces for the Industries: Send Apex Async Request invocable action and for using the integration framework with Continuation.

- **[industriesserviceprocess Namespace](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-namespace-industriesserviceprocess.md)**

  The `industriesserviceprocess` namespace provides an interface for a preprocessor class that transforms and validates data for custom attributes in the Service Catalog Connect REST API.

- **[Sample Apex Class to Create Case Records for Service Process Requests](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/service-ps-sample-apex-classes-for-serv-proc-requests-case-creation.md)**

  When a service process request is submitted, an Apex class invokes the service process connect API to create a case. The apex class extracts the details provided for the service request and assigns these details to the data attributes defined for the service process in Service Process Studio. The Apex class then passes the attributes and their values to the connect API to create a case.
