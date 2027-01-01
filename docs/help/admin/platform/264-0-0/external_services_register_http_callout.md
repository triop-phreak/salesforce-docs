---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54954e1ff3053ac8d38d4c75e5cb2fdeee399dde10320a12c50184f4ccf821fe
title: Register an HTTP Callout Action in a Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/external_services_register_http_callout.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.external_services_register_http_callout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a574c45ebb5c8b1af8ad95f9ca5739c30389df3bb37747e47d13a87c4dfbee5
description: Automatically register an external service by declaratively defining an HTTP Callout action in Flow Builder.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Register an HTTP Callout Action in a Flow

Automatically register an external service by declaratively defining an HTTP Callout action in Flow Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

After you configure the HTTP callout action in a flow, Flow Builder auto-generates an external service registration, an invocable action, and Apex-defined types. You can then use the data output of the API request as input within Flow Builder and across Salesforce.

#### See Also

- [HTTP Callout](https://help.salesforce.com/s/articleView?id=platform.flow_http_callout.htm&type=5&language=en_US)