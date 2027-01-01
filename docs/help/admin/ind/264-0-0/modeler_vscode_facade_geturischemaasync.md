---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad10e9fb7c5ee868db25df8ec8772e705abfa51ba40fd4e71bcf1ddb9a10d271
title: getUriSchemeAsync()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_geturischemaasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_geturischemaasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1b0504b10d697bc5c4c865c71c43f449a43252f29ac486cc732c37aa743c76b
description: To enable error free input of Consumer Goods Cloud application URL in the Deployment screen, that is the first screen, the user can click the URL from the link in the email attachment or any other source.
products:
  - Consumer Goods
release: "264"
---
# getUriSchemeAsync()

To enable error free input of Consumer Goods Cloud application URL in the Deployment screen, that is the first screen, the user can click the URL from the link in the email attachment or any other source.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

This URL is retrieved by an API, `Facade.getUriSchemeAsync()`, and is populated in the Deployment URL field in the first screen. The URL is then validated and an error message is displayed if the URL is incorrect.

## Parameters

None

## Returns

The API returns a promise for valid parameters and rejects the promise if the parameters are invalid.