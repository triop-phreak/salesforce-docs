---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9b4baea9104f2e14bc768b0246649788fc1147672036b379bcdfe306a5c5cc21
title: WSS Module 2.2
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/wss-module/2.2/index.md
canonical_url: https://docs.mulesoft.com/wss-module/2.2/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 25dea1744ea8afdc74f20858f9c3cf39cf1b914093ac07550010859ab0e03029
description: MuleSoft Documentation Site
products:
  - WSS Module
release: "2.2"
latest: false
---
---
product: WSS Module
version: 2.2
---

# WSS Module 2.2

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

WSS Module enables you to process and validate an inbound SOAP request against a given Web Service
Security (WSS) extension configuration to, for example, validate the request’s signature, perform an
LDAP authentication, or decrypt the inbound message. WSS Module also enables you to sign your
response by adding a WSS header to it, or to encrypt your outbound message.

Version 2.2 introduces dynamic telemetry traces to improve API operation identification, visibility
into API behavior, and troubleshooting.

For information about compatibility and fixed issues, see the WSS Module Release Notes.

## Before You Begin

To use this connector, you must be familiar with:

- The WSS Module API

- Anypoint Connectors

- Mule runtime engine (Mule)

- Elements and global elements in a Mule flow

- How to create a Mule app using Anypoint Studio

Before creating an app, you must have access to:

- The WSS Module target resource

- Anypoint Platform

- Anypoint Studio or Anypoint Code Builder

- Web Services Security (WSS) extension for SOAP

## Common Use Cases for the Connector

WSS Module enables you to validate WSS headers in inbound SOAP requests to your application to:

- Decrypt a SOAP envelope according to the encryption information

- Validate a signature

- Verify the freshness of the message using `timestamp` information

- Verify the `Username` and `Password` credentials of `UsernameToken`

- Verify the `LDAP` credentials of `UsernameToken`

- Determine whether `UsernameToken` is expired

- Determine whether a SAML assertion expired

- Verify the signature of a SAML assertion.

- Verify that a SAML assertion has a specific confirmation method.

Using WSS Module, you can also add WSS headers to your outbound SOAP response to:

- Encrypt some or all of your SOAP message content

- Sign your SOAP message

See the [WSS Module Examples](https://docs.mulesoft.com/wss-module/2.2/wss-examples) section for detailed examples.

## Audience

- New user

  To create your Mule app, see:

  - [Studio Configuration](https://docs.mulesoft.com/wss-module/2.2/wss-studio) to help extend your understanding of WSS Module.

  - [Examples](https://docs.mulesoft.com/wss-module/2.2/wss-examples), with use case information for the connector

- Advanced user

  Read the following:

  - [XML and Maven Support](https://docs.mulesoft.com/wss-module/2.2/wss-xml-maven)

  - [Examples](https://docs.mulesoft.com/wss-module/2.2/wss-examples), with use case information for the connector

## Next Step

After you complete the prerequisites and experiment with templates and examples, you are ready to
create an app and configure the connector using [Anypoint Studio](https://docs.mulesoft.com/wss-module/2.2/wss-studio).

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Use Exchange to Discover Connectors, Templates, and Examples](https://docs.mulesoft.com/connectors/introduction/intro-use-exchange)

- [WSS Module on Exchange](https://www.mulesoft.com/exchange/?search=wss-module&type=connector)

- [Salesforce Help](https://help.salesforce.com)
