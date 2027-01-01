---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3944fa4ade0a1839f684eef0d5c82586eac1e0e6249155e51e2e8e38f51e21be
title: checkNetworkCredentialsAsync(userName, password)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_checknetworkcredentialsasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_checknetworkcredentialsasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1010eb8f314a7cc774d4c9603caa069df7c9dcc0a7316187e30e5384f02d374
description: Facade.checkNetworkCredentialsAsync() is one of the KeyChain API methods for providing a secure key-value storage for framework users. This storage can be used to store any sensitive information, such as credentials for web-based authentication.
products:
  - Consumer Goods
release: "264"
---
# checkNetworkCredentialsAsync(userName, password)

_Facade.checkNetworkCredentialsAsync()_ is one of the KeyChain API methods for providing a secure key-value storage for framework users. This storage can be used to store any sensitive information, such as credentials for web-based authentication.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

checkNetworkCredentialsAsync() checks whether the given username and password are equal to the username and password saved in the KeyChain.

## Parameters

- userName: The username to be checked; mandatory non-empty string.
- password: The password of the given username to be checked; mandatory string.

## Returns

- A promise

## Example

```
Facade.checkNetworkCredentialsAsync('john', 'bYebYe').then(function (status) {
// status: true if username & pass are equal to the one saved in the secure storage; false if username & pass are NOT equal to the one saved in the secure storage
},
function (err) { // failure
// err - error object or error string
});
```