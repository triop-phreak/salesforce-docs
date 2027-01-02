---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4d958873b9180a7f6c494fe52d94692e51b9addd19979ea6c68394c47af0cee4
title: Run Anypoint Studio in FIPS 140-3-Compliant Environments
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/studio/studio-fips-140-3-support.md
canonical_url: https://docs.mulesoft.com/studio/studio-fips-140-3-support
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d5646c3d725eee6f2244cdf2b59a1c2b24804d654e91ff491b1c5bff3794515e
description: MuleSoft Documentation Site
products:
  - Studio
latest: true
---
---
product: Studio
---

# Run Anypoint Studio in FIPS 140-3-Compliant Environments

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can run Anypoint Studio in environments configured for FIPS 140-3-compliant cryptography, so
your teams keep development workflows aligned with security requirements.

Support for FIPS makes Studio compatible with compliant operating systems and Java cryptographic
configurations.

If your environment enforces FIPS policies, Studio uses approved cryptographic providers and
stricter security controls. Verify that the Mule runtime version you use in Studio is also FIPS
140-3 compliant. Some non-compliant algorithms or legacy settings require updates in project and
runtime configurations.
