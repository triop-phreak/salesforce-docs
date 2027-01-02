---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9a3ac5a9a879950435a88d9590287a9299435647ea8873bcacc4f3bdfbea9fe8
title: Enabling the Request Access Button
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/exchange/to-enable-the-request-access-button.md
canonical_url: https://docs.mulesoft.com/exchange/to-enable-the-request-access-button
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e93da05108265ad34dde29d1a5c3e1aac89e76294de804dff18455ef13643c20
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
---
product: Exchange
---

# Enabling the Request Access Button

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Users specify what applications can have access to an API by clicking the **Request access** button.

Exchange Administrators see **Request access** in the **More options** menu
![The More Options icon](/mulesoft/current/en-us/exchange/_images/ex2-more-options-icon.png).

Enabling the **Request access** button requires the Exchange Administrator permission.

To show the **Request access** button, create an API asset and then configure it:

1.  In API Manager, click **Manage API** > **Manage API from Exchange** to open the API.

2.  Use the URL of your API asset in Exchange as the Implementation URI in API Manager.

3.  After opening your API in API Manager, you can view the API Instance ID value as well as other
    useful information.

4.  In Exchange, the **Request access** button appears in the three dots menu.

In API Manager, the API’s Status is marked as unregistered. To register the API, deploy the API to
Anypoint Runtime Manager. Changing the API Status to registered is not required to make the API
usable in Exchange.

## Request Access Display Criteria

To display the **Request access** button on an Exchange public portal:

1.  Publish a REST, SOAP, or HTTP API in Exchange.

    A REST API can be either an OAS or RAML API specification.

2.  Create an instance of the API in API Manager.

3.  Set the instance as public in **API instances**.

4.  If the instance’s URL is not present, set the instance’s URL in **API instances**.

If the instance is private, then the portal displays the **Request access** button only to logged-in
users.

If the instance is public, then the portal displays the **Request access** button to all users. If a
logged-out user requests access, then Exchange prompts them to log in.
