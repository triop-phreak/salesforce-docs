---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ef8d4a9a74d3ac744b0bf07a81f29ddec6776f5dc7f5b84a84b64064f298602
title: Don't Run Untrusted Code or Make Untrusted Calls
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-code-dont-run-untrusted-code-or-make-untrusted-calls.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-dont-run-untrusted-code-or-make-untrusted-calls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65499462fbc1275eb95092a7e5c2a33c6b19d2473b728e8b606770d238383695
products:
  - AppExchange
---

# Don't Run Untrusted Code or Make Untrusted Calls

Several DataWeave functions execute code or fetch remote content. When their parameters come from user input, an attacker can run arbitrary code in your connector or reach internal services.

## Don't Evaluate Untrusted Code

DataWeave's eval(), run(), evalUrl(), and runUrl() functions execute DataWeave code from strings or URLs. If the script or URL parameter is user-controlled, an attacker can execute arbitrary DataWeave code from a remote location.

**Do:** Run scripts only from your own repository or trusted sources before you pass them into eval, run, evalUrl, or runUrl.

**Don't:** Pass user-provided URLs or script bodies directly into these functions.


## Example
**Vulnerable**

```nolang
dw::Runtime::evalUrl(payload.scriptUrl, {}, {})
```

**Secure**

```nolang
dw::Runtime::evalUrl("classpath://scripts/trusted-transform.dwl", {}, {})
```

## Don't Deserialize Untrusted Java Objects

read(..., "application/java") deserializes Java objects from raw bytes. Attacker-controlled serialized data can trigger gadget-chain attacks in vulnerable classpaths.

**Do:** Deserialize Java objects only from sources that you trust.

**Don't:** Call read(..., "application/java") on user input.


## Example
**Vulnerable**

```nolang
read(payload.serializedObject, "application/java")
```

**Secure**

```nolang
read(payload.userJson, "application/json")
```

## Validate URLs Before Fetching

readUrl() accepts `http://`, `https://`, and `classpath://` URLs.

With a user-controlled URL, an attacker can target internal services, cloud instance-metadata endpoints, or private IPs.

**Do:** Maintain an allowlist of schemes and hosts before you pass a URL into readUrl().

**Don't:** Accept file://, classpath://, or internal IPs from request parameters.


## Example
**Vulnerable**

```nolang
readUrl(payload.url, "application/json")
```

**Secure**

```nolang
var u = parseURI(payload.url default "")
var allowedHosts = ["api.example.com"]
---
if ((u.isValid default false) and ((u.scheme default "") == "https") and ((u.host default "") in allowedHosts))
  readUrl(payload.url, "application/json")
else
  fail("blocked-url")
```

## Constrain Classpath URL Fetches

readUrl() with classpath:// resolves against the project classpath. With user-controlled path strings, an attacker can discover internal configuration files and property files inside your connector's resources.

**Do:** Validate every classpath path against an explicit allowlist before you fetch it.

**Don't:** Concatenate user input into a classpath:// URL.


## Example
**Vulnerable**

```nolang
readUrl("classpath://" ++ payload.path, "text/plain")
```

**Secure**

```nolang
if ((payload.path as String) in ["configs/public.properties", "templates/help.txt"])
  readUrl("classpath://" ++ payload.path, "text/plain")
else
  fail("blocked-path")
```

