---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0daff442a7c4de273728dbaff326b39d2921b1afc8d226381537b29f9df2d10
title: New Connect REST APIs in Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_contracts_new_connect_rest_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_contracts_new_connect_rest_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b3491fbde5a14f9c50f050e92aec7452cfcaa94551fb80b30ebe69f58dd241f
description: Bring AI-assisted risk review and playbook standards into your contract workflows. Start an asynchronous risk analysis for a contract document version and a poll for its findings. Also, create a playbook version from a content document, and retrieve the playbook content chunks that best match a passage of contract text.
products:
  - Cross Cloud
release: "264"
---
# New Connect REST APIs in Salesforce Contracts

Bring AI-assisted risk review and playbook standards into your contract workflows. Start an asynchronous risk analysis for a contract document version and a poll for its findings. Also, create a playbook version from a content document, and retrieve the playbook content chunks that best match a passage of contract text.

## New Connect REST API Resources

Start a risk analysis for a contract document version

Make a POST request to the new `/connect/contracts-ai/contract-document-version/`contractDocumentVersionId`/risk-analysis` resource.

New request body: Contract Risk Analysis Input

New response body: Contract Risk Analysis Run

Get the status and findings of a risk analysis run for a contract document version

Make a GET request to the new `/connect/contracts-ai/contract-document-version/`contractDocumentVersionId`/risk-analysis` resource.

New response body: Contract Risk Analysis Run

Get the playbook content chunks that match a query string

Make a GET request to the new `/connect/playbook/playbook-contents` resource.

New response body: Playbook Content

Create a playbook version from a content document

Make a POST request to the new `/connect/playbook/playbook-version` resource.

New request body: Playbook Version Input

New response body: Playbook Version Details

#### See Also

- [_Salesforce Contracts_: Salesforce Contracts Resources](https://developer.salesforce.com/docs/atlas.en-us.clm_developer_guide.meta/clm_developer_guide/connect_resources_contracts_resources.htm)