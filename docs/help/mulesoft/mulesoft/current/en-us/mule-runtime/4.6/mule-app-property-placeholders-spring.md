---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1cc533d2bb540f73805ee93b0f55e808b87876e3c81dc7679fca798f4fbabdb2
title: Create Placeholders for Spring Configurations
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.6/mule-app-property-placeholders-spring.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.6/mule-app-property-placeholders-spring
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9e52c5dde054243e2dd5084c8304f74357b27c222987274e6f63164e889a7b5f
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.6"
latest: false
---
---
product: Mule Runtime
version: 4.6
---

# Create Placeholders for Spring Configurations

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Spring module in a Mule app can use any sort of Spring configurations. You can define the Spring
property placeholders in a `.properties` file (for example, `spring-properties.properties`) that are
fully interoperable with the Spring module.

The properties in the file takes this form:

springPropertyA=springPropertyAValue springPropertyB=springPropertyBValue

In Anypoint Studio, you must store the file in the project directory for your Mule app:

- `/src/main/resources`

You can add the `.properties` file to your Mule app through the Global Element called Configuration
Properties. The XML for this element looks like this:

`<configuration-properties file="spring-properties.properties" doc:name="Spring Property Placeholders" doc:id="07ee5c11-bc54-4d55-91b8-ce02f743cb7a" />`

Note that you cannot use a YAML file to create Spring property placeholders, as you can for
non-Spring modules.

## See Also

- [Configure Properties](https://docs.mulesoft.com/mule-runtime/4.6/configuring-properties)

- [Create Property Placeholders for Mule Apps](https://docs.mulesoft.com/mule-runtime/4.6/mule-app-properties-to-configure)
