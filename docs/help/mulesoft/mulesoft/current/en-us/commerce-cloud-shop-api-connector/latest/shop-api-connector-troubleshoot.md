---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e1fc0459e42cda845eaf65c098e30332159dc43c89ba514a6522b487b093256f
title: Commerce Cloud B2C Shop Connector 2.1 - Troubleshoot
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/commerce-cloud-shop-api-connector/latest/shop-api-connector-troubleshoot.md
canonical_url: https://docs.mulesoft.com/commerce-cloud-shop-api-connector/latest/shop-api-connector-troubleshoot
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dc56b8a0b20e72fba41345f788d2fd0e1c343279d8228e129c353cac3474d654
description: MuleSoft Documentation Site
products:
  - Salesforce Commerce Cloud B2C Shop API Connector
release: "2.1"
latest: true
---
---
product: Salesforce Commerce Cloud B2C Shop API Connector
version: 2.1
is-latest-version: true
---

# Commerce Cloud B2C Shop Connector 2.1 - Troubleshoot

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

There are a few scenarios when the Commerce Cloud B2C Shop Connector might return 4XX errors.

**400 Bad Request**

Commerce Cloud B2C Shop Connector might return a `400 Bad Request` error response if the URI
parameters, such as Organization Id, Site Id, and Version parameters are not passed with the proper
values, for example:

- The parameters are passed with the wrong values.

- The parameters are passed with an extra space.

## Solution

Correct and pass the proper values.

**401 Unauthorized**

Commerce Cloud B2C Shop Connector might return a `401 Unauthorized` error response in the following
cases:

- The Client Id used in the configuration is incorrect.

- The Client Secret used in the configuration is incorrect.

## Solutions

- Correct and pass the proper values for the Client ID and Client Secret.

- If the Client Id and Client Secret are both correct and you are still getting the error, contact
  the Commerce Cloud team.

**403 Forbidden**

Commerce Cloud B2C Shop Connector might return a `403 Forbidden` error response if the Scopes used
in the configuration are incorrect.

## Solution

- Correct and pass the proper values for the Scopes.

**405 Method Not Allowed**

Commerce Cloud B2C Shop Connector method returns a `405 Method Not Allowed` error when a resource
that previously supported an HTTP POST got removed and had its HTTP GET method deprecated because of
business decisions.

## Solution

- Contact the Commerce Cloud team.

**415 Unsupported Media Type**

Commerce Cloud B2C Shop Connector might return a `415 unsupported media type` error response in
these cases:

- The body type the user is passing to the connector `Content` parameter does not match the required
  input type.

- Expression mode is enabled and the output type of the body is not defined as `application/json`.

## Solution

- Use the correct type for the body.

- Enable Expression mode and define the output type of the body as `application/json`.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)

- [Known Issues](https://help.salesforce.com/s/issues)
