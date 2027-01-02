---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c423787f08ab443cc6982434f3e34399a360c28975093492b57ba0db3959d253
title: Namespaces in the Partner WSDL
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/partner/sforce-api-partner-namespaces.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-partner-namespaces.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6a8dccc325090761796aebfd1fefbfd5ee91c59590b8b9251f3aa75c90a534f
products:
  - Salesforce Platform
---

# Namespaces in the Partner WSDL

In XML, every tag has a defined namespace. In the enterprise.wsdl, namespaces are handled implicitly. When using API calls with the partner WSDL, however, you need to explicitly specify the correct namespaces for API calls, objects, and fields, and faults. This rule applies to predefined and custom objects and fields.

| For       | Namespace                             |
| --------- | ------------------------------------- |
| API Calls | `urn:partner.soap.sforce.com`         |
| sObjects  | `urn:sobject.partner.soap.sforce.com` |
| Fields    | `urn:sobject.partner.soap.sforce.com` |
| Faults    | `urn:fault.partner.soap.sforce.com`   |
