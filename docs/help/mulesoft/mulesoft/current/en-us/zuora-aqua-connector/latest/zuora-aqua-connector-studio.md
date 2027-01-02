---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 984651074d19a443ec2cdd79ccdf6fbf575d6d6d074dbb0160f70d5e3149d561
title: Zuora AQuA Connector Studio Configuration
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/zuora-aqua-connector/latest/zuora-aqua-connector-studio.md
canonical_url: https://docs.mulesoft.com/zuora-aqua-connector/latest/zuora-aqua-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4c9d78d4b4a074ff5d9656b5a6a6049e60ad1d87f41e60762259fe471c919872
description: MuleSoft Documentation Site
products:
  - Zuora AQuA Connector
release: "1.0"
latest: true
---
---
product: Zuora AQuA Connector
version: 1.0
is-latest-version: true
---

# Zuora AQuA Connector Studio Configuration

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To configure a connector in Anypoint Studio, follow this process:

1.  Add the connector to your Mule project.

2.  Configure the connector.

3.  Configure an input source for the connector.

## Add the Connector to Your project

Anypoint Studio provides two ways to add the connector to your Mule project:

- From the Exchange button in the Studio taskbar

- From the Mule Palette view

### Add the Connector Using Exchange

1.  In Studio, create a Mule Project.

2.  Click the Exchange **(X)** icon in the upper-left of the Studio task bar.

3.  In Exchange, click **Login** and supply your Anypoint Platform username and password.

4.  In Exchange, search for **Zuora AQuA**.

5.  Select the connector and click **Add to project**.

6.  Follow the prompts to install the connector.

### Add the Connector in Studio

1.  In Studio, create a Mule project.

2.  In the Mule Palette view, click **(X)** Search in Exchange\*.

3.  In **Add Modules to Project**, type "Zuora AQuA" in the search field.

4.  Click this connector’s name in **Available modules**.

5.  Click **Add**.

6.  Click **Finish**.

## Configure an Input Source

Configure an input source for the connector, such as an operation for this connector, **HTTP
Listener**, or **Scheduler**.

## Configure the Connector

To configure this connector:

1.  Drag a connector operation into the Studio canvas.

2.  To create a global element for the connector, set these fields:

    - **Username**: Zuora username

    - **Password**: Zuora password

    - **Base Uri**: Base path of the AQuA API for your instance. For example:  
      `[https://rest.apisandbox.zuora.com:443/](https://rest.apisandbox.zuora.com:443/)`

      ![Global element properties window for Basic authentication](/mulesoft/current/en-us/zuora-aqua-connector/latest/_images/zuora-aqua-basic-auth-studio.png)

## Next Step

After configuring this connector in Studio, see the
[Zuora AQuA Examples](https://docs.mulesoft.com/zuora-aqua-connector/latest/zuora-aqua-connector-examples) section to experiment with the Zuora AQuA
connector.

## See Also

[Salesforce Help](https://help.salesforce.com)
