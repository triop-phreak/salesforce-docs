---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a54f303f606de6329d10911b985705439f96005e1c2668a1e67ac937441a5169
title: Use Strong Cryptography
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-code-use-strong-cryptography.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-use-strong-cryptography.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e7ca5dc23530fedc92ecdfc963bb086ed156fc249f7c73de8231e17dd9ddf22
products:
  - AppExchange
---

# Use Strong Cryptography

DataWeave includes weak hash functions and encoding helpers that can look like security controls. Choose appropriate algorithms when your connector hashes or encrypts data, and compare secrets carefully.

## Use SHA-256 or Stronger for Hashing

MD5, SHA-1, hashWith (which defaults to SHA-1), and HMACWith (which defaults to HmacSHA1) are cryptographically broken for collision resistance.

**Do:** Specify "SHA-256" or stronger explicitly for hashing, and "HmacSHA256" or stronger for HMAC.

**Don't:** Use MD5 or SHA-1, or rely on default algorithm selection.


## Example
**Vulnerable**

```nolang
dw::Crypto::MD5(payload.data as Binary)
```

**Secure**

```nolang
dw::Crypto::hashWith(payload.data as Binary, "SHA-256")
```

## Don't Treat Base64 as Encryption

Base64 is an encoding, not encryption. Anyone with the encoded value can decode it.

**Do:** Use real encryption or tokenization for sensitive data at rest or in transit.

**Don't:** Use toBase64() on sensitive data and treat it as protected.


## Example
**Vulnerable**

```nolang
{ protectedSsn: toBase64(payload.ssn as Binary) }
```

**Secure**

```nolang
{ ssnToken: java!com::example::Tokenization::tokenize(payload.ssn as String) }
```

## Don't Compare Secrets with Plain Equality

DataWeave's == operator on strings is not constant-time. When you compare a secret, such as a token or password, with ==, you can leak it one character at a time through timing differences. If you hash both sides and compare the hashes with ==, the operation still isn't constant-time. The timing leak shifts to the hash comparison.

**Do:** Move secret comparisons to a constant-time primitive, typically a Java helper that wraps java.security.MessageDigest.isEqual.

**Don't:** Compare tokens, passwords, or any secret value with == in DataWeave.


## Example
**Vulnerable**

```nolang
payload.token == vars.expectedToken
```

**Secure**

```nolang
java!com::example::SecurityUtils::constantTimeEquals(payload.token, vars.expectedToken)
```

