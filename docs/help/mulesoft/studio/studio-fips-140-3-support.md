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
