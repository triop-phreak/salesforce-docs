---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33f760a947edd063724dab2e1f8b46f9a90309b7feecb2a8bf3a5e0e544a8d5b
title: Limitations of DataWeave in Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/dataweave/dataweaveinapex-limitations.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/dataweaveinapex-limitations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58e23745395315c32e72650685226ad225170ac84acba35e507d176efd5fbbff
products:
  - Salesforce Platform
---

# Limitations of DataWeave in Apex

DataWeave in Apex has these limitations.

- The DataWeave Java bridge, that is, the ability to bind to static Java methods is disabled. See [Introduction to Mule 4](https://docs.mulesoft.com/mule-runtime/4.2/intro-java-integration). Features that interact with the environment such as the `readURL` and `envVar` functions are also disabled. These checks are done at script creation time instead of at runtime.
- You must specify an encoding for binary input (Apex Blobs) to be coerced to strings: `binaryVariable as String {encoding: 'utf8' }"`.
- DataWeave is constrained to disallow the loading of additional libraries. Therefore, scripts must be self-contained.
- DataWeave modules and importing other scripts aren’t supported. For example, `import modules::MyMapping` as per [Using a Mapping File](https://docs.mulesoft.com/dataweave/2.4/dataweave-create-module#using-a-mapping-file-in-a-dataweave-script) in a DataWeave Script isn’t supported.

  **note:** The feature supports built-in modules. See [DataWeave Reference](https://docs.mulesoft.com/dataweave/2.3/dw-functions).

- DataWeave in Apex doesn’t support these content types.

  - [Flat File Format ](https://docs.mulesoft.com/dataweave/2.4/dataweave-formats-flatfile) (`application/flatfile`)
  - [Excel](https://docs.mulesoft.com/dataweave/2.4/dataweave-formats-excel) (`application/xlsx`)
  - [Avro](https://docs.mulesoft.com/dataweave/2.4/dataweave-formats-avro) (`application/avro`)

- Apex classes must be at API version 53.0 or later to access DataWeave integration methods.
- There’s a maximum of 50 DataWeave scripts per org.
- The maximum body size of one DataWeave script is 100,000 (one hundred thousand) characters.

**note:** XML Entity Expansion isn’t supported, either currently or in the future, as a guard against denial of service attacks.
