---
product: Release Notes
version: master
---

# APIkit for SOAP 1.1.3 Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**July 24, 2018**

This version of APIkit for SOAP includes bug fixes.

For Anypoint Studio, this version is distributed as Anypoint APIkit SOAP Extension 1.1.3.

## Compatibility

<table><colgroup><col> <col></colgroup><thead><tr><th>Software</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule Runtime</p></td><td><p>4.1.0 and later</p></td></tr><tr><td><p>Anypoint Studio</p></td><td><p>7.1.0 and later</p></td></tr><tr><td><p>SOAP</p></td><td><p>1.1 and 1.2</p></td></tr></tbody></table>

## Fixed in This Release

- Use currentThread().classloader to load WSDL.

- WSDL and xsd resources are now included in mule-artifact.json.

- Backport: APIKIT For SOAP is not routing to the correct flow when no soapAction defined.

- Scaffolder does not load the full WSDL definition with references.

- Upgrade WSDLParser version in SOAPKIT for M4.

- Failed to deploy artifact `[soap-exp-api]` when creating a Mule application based on WSDL.

- Referenced WSDL and XSD are not copied to `/api` during scaffolding.

## See Also

- [MuleSoft Trailblazer Community](https://trailhead.salesforce.com/trailblazer-community/neighborhoods/mulesoft)

- [Known Issues](https://help.salesforce.com/s/issues)
