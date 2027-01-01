---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ecc198c0ad1789e77d1991265fb2fc06135e9fdd0c8550289168f813feb9032
title: OCAPI JWT Response to Updated Passwords Is Changed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_ocapi_jwt_experience_for_updated_passwords.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_ocapi_jwt_experience_for_updated_passwords.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 415d311d38e0e13e84bcbcf8543f7af5b1d81604b8795a1b24925cfb2f3ba787
description: To enhance security and align with the SLAS JWT session handling, we updated how the OCAPI JWT handles password changes. Now, if your customer changes their password, all previously issued active OCAPI JWTs are invalidated. The OCAPI client receives an HTTP 401 response, accompanied by a body message that indicates an invalid access token. Previously, the JWT remained valid until its normal timeout.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# OCAPI JWT Response to Updated Passwords Is Changed

To enhance security and align with the SLAS JWT session handling, we updated how the OCAPI JWT handles password changes. Now, if your customer changes their password, all previously issued active OCAPI JWTs are invalidated. The OCAPI client receives an HTTP 401 response, accompanied by a body message that indicates an invalid access token. Previously, the JWT remained valid until its normal timeout.

```
“fault”: {
        “arguments”: {
        “accessToken”: “Customer credentials changed after token was issued. Please Login again.”
        },
        “type”: “InvalidAccessTokenException”,
        “message”: “The request is unauthorized, the access token is invalid.”
        }
```