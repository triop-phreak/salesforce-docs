---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 182870db8cb1d70004fc6e18ab69aa7601ae0b9e12859eddb82bd5223a297187
title: Configuring Policy Logging
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/pdk/1.9/policies-pdk-configure-features-logging.md
canonical_url: https://docs.mulesoft.com/pdk/1.9/policies-pdk-configure-features-logging
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 12c25345bf52fc10350572b9d0fb3ca73ef4212ec5c3c62074261efbc973c339
description: MuleSoft Documentation Site
products:
  - Omni Gateway Policy Development Kit (PDK)
release: "1.9"
latest: false
---
---
product: Omni Gateway Policy Development Kit (PDK)
version: 1.9
---

# Configuring Policy Logging

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Omni Gateway Policy Development Kit (PDK) provides a logging mechanism that generates a log message
enriched with the API instance ID, policy ID, and request ID.

Insert custom logs with the following macros by using the `pdk::logger;` package:

- `logger::debug!`

- `logger::info!`

- `logger::warn!`

- `logger::error!`

The macros behave the same as the
[Rust std::format! macro](https://doc.rust-lang.org/std/macro.format.html). The first parameter must
be a format string literal. Use `{}` in the literal to pass parameters, for example:

```Rust
use pdk::logger;

// [...]

let value = "there!";
logger::debug!("Hello there!");
logger::info!("Hello {}", value);
logger::warn!("Hello {value}");
logger::error!("Hello {}", "there!");
```

All examples appear in the Omni Gateway logs in the following format:

\[flex-gateway-envoy\]\[<log-level>\] wasm log <policy-name>.<api-instance-name> main: \[policy:
<policy-name>\]\[api: <api-instance-name>\]\[req: <request-id> \] Hello there!

For more information about viewing Omni Gateway logs, see
[Monitoring Omni Gateway](https://docs.mulesoft.com/gateway/latest/gateway-monitor).
