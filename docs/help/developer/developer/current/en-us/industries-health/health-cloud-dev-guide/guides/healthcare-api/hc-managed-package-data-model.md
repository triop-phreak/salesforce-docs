---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c196a8093941def19e86c2e35eb7936d61bdb3e1ae938556cbc2494dca8c7c2b
title: Health Cloud Managed Package Data Model
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-managed-package-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-managed-package-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6549c9ea060959b945bf6d92663600908b75593ba9e194f43a594fda501388a7
products:
  - Health
---

# Health Cloud Managed Package Data Model

The Health Cloud managed package provides a set of custom objects to store and access specialized health information.

To verify the complete list of fields for an object, you can use a describe call from the API, or inspect with an appropriate tool, for example, inspecting the WSDL or using a schema viewer.

**note:** The custom objects, components, classes, and triggers delivered in the Health Cloud managed package are one API version behind the core Salesforce API. Health Cloud standard objects have the same API version as core Salesforce. For example, if your org’s API version is 43, the custom objects in the Health Cloud managed package are API version 42, and the standard Health Cloud objects are API version 43.

