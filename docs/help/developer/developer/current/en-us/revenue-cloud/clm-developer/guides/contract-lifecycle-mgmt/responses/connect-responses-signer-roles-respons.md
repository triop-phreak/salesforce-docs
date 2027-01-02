---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5286ff8bdce48c29bf928237081fc87f1636c51793d145f51a5a12352f98d73
title: Signer Roles Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-signer-roles-respons.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-signer-roles-respons.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26c0b64f0682d50b5b0fcb7d2e15b455213921def443a1e31082346727630f2b
products:
  - Salesforce Contracts
---

# Signer Roles Details

Details of the e-signature signer roles.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`signerRoles`|String[]|Indicates the index or order of the signer in the e-signature.|Big, 56.0|56.0|

## JSON Example


```nolang

{
    "signerRoles": [
                        "signer1",
                        "signer2",
                        "signer3",
                        "signer4",
                        ........
                        "signerN"
                    ]
}
```

