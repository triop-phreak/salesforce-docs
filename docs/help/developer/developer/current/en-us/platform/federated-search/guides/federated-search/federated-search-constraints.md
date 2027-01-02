---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07f151e9fadd0dc437a87e8f0975e183fa908dbae2cbb7be048310e6305c8fa0
title: Constraints
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/federated-search/guides/federated-search/federated-search-constraints.md
canonical_url: https://developer.salesforce.com/docs/platform/federated-search/guide/federated-search-constraints.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45de3936240971c8fafb64030007dd050391a8f7948ad527244a8c6fc143806e
products:
  - Salesforce Platform
---

# Constraints

Because this API follows the OpenSearch specification, the API requires the same elements as the OpenSearch specification with additional optional Salesforce extensions. External search providers who conform to this API remain fully compliant to the OpenSearch specification and can be queried by any OpenSearch client at the same URL endpoint. The API supports Atom and RSS results, with UTF-encoding. However, there are some limitations to this API.

|Element|Constraint|
|-------|----------|
|`<OpenSearchDescription>`|Required exactly one time. The Salesforce Federated Search namespace http://salesforce.com/2016/federatedsearch/1.0 is optional if it’s used in the OpenSearchDescription.|
|`<Url type=”application/atom+xml” rel=”results”>` OR `<Url type=”application/rss+xml” rel=”results”>`|Required exactly one time. Other `<Url>` elements for `type` and `rel` values can be included. You must have exactly one `<Url> `with either `type=”application/atom+xml”` or `type=”application/rss+xml”`, and `rel=”results”`. API version 1 supports only the HTTPS request GET method.|
|`<InputEncoding>` and `<OutputEncoding>`|You must declare at least UTF-8, which is the default encoding when those elements are omitted.|

