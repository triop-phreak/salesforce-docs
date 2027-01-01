---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ebd4e32ec7b6d22bc9234de42e9520f194b3c0cea3ba00461f1bf192f86cfbc
title: OAuth 1.0.A Authorization Error Codes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/remoteaccess_errorcodes.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_errorcodes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83faeedacaea91433d432562ff2194e065a2c6bde1ef2218393a130c5f56d8bf
description: Errors can occur during authorization. For example, the callback URL is invalid. When errors occur during the OAuth 1.0.A flow, Salesforce returns an error code.
products:
  - Security
  - Cross Cloud
release: "264"
---
# OAuth 1.0.A Authorization Error Codes

Errors can occur during authorization. For example, the callback URL is invalid. When errors occur during the OAuth 1.0.A flow, Salesforce returns an error code.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

To help troubleshoot why an error occurred, review the following error code descriptions.

  
| Fault Code | Error | Notes |
| --- | --- | --- |
| 1701 | Failed: Nonce Replay Detected | A nonce can only be used once. |
| 1702 | Failed: Missing Consumer Key Parameter | The `oauth_consumer_key` parameter isn’t provided. |
| 1703 | Failed: Invalid Access Token | The access token is invalid. |
| 1704 | Failed: Version Not Supported | The required version for the `oauth_version` parameter is 1.0. |
| 1705 | Failed: Invalid Timestamp | The timestamp can be missing, in the future, too old, or malformed. |
| 1706 | Failed: Invalid Nonce | The nonce is missing. |
| 1707 | Failed: Missing OAuth Token Parameter | The `oauth_token` parameter is missing. |
| 1708 | Failed: IP Address Not Allowed | The IP address is restricted or called during invalid login hours. |
| 1709 | Failed: Invalid Signature Method | The request token contains an invalid `oauth_signature_method` parameter. |
| 1710 | Failed: Invalid Callback URL | The request token contains an invalid `oauth_callback` parameter. Value must be either `oob` or a valid URL that uses https. |
| 1711 | Failed: Invalid Verifier | The access token. contains an invalid `oauth_verifier` parameter. |
| 1712 | Failed: Get Access Token Limit Exceeded | The connected app attempted to exchange a request token for an access token three times. |
| 1713 | Failed: Consumer Deleted | The connected app has been deleted from the Salesforce org. |
| 1716 | Failed: OAuth Api Access Disabled | Either the Lightning Platform web services API isn’t enabled for the org, or OAuth API access has been disabled for the org. |