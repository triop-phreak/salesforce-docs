---
product: DataWeave
version: 2.13
is-latest-version: true
---

# HMAC (dw::util::jwt::HMAC)

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This module provides functionality to create signed JSON Web Tokens using HMAC.

The supported HMAC algorithms are:

- HS256

- HS384

- HS512

Signing keys must be at least 256, 384, and 512 bits long for HS256, HS384, and HS512, respectively.

To use this module, import it to your DataWeave code. For example, by adding the line
`import * from dw::util::jwt::HMAC` to the header of your DataWeave script.

_Introduced in DataWeave version 2.6.0._

## Functions

<table><colgroup><col> <col></colgroup><thead><tr><th>Name</th><th>Description</th></tr></thead><tbody><tr><td><p><a href="dw-hmac-functions-jwt">JWT</a></p></td><td><p>Generate JWT with header, payload, and signature by specific algorithm.</p></td></tr></tbody></table>

## Variables

- [HMAC Variables](dw-hmac-variables)
