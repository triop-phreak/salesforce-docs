---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7eefae5c0458596f87fd2dbb10e71da61237e33e0a920af4ea4e0f2aa4b09fca
title: Create Placeholders for Spring Configurations
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.9/mule-app-property-placeholders-spring.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.9/mule-app-property-placeholders-spring
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 29a7fb8f0d29b66e72eca5265443c50339b705b8b64eddd55602e8f7fcca4247
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.9"
latest: false
---
---
product: Mule Runtime
version: 4.9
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

- [Configure Properties](https://docs.mulesoft.com/mule-runtime/4.9/configuring-properties)

- [Create Property Placeholders for Mule Apps](https://docs.mulesoft.com/mule-runtime/4.9/mule-app-properties-to-configure)
