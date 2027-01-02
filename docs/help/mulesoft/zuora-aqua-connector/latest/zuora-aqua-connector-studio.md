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

      ![Global element properties window for Basic authentication](_images/zuora-aqua-basic-auth-studio.png)

## Next Step

After configuring this connector in Studio, see the
[Zuora AQuA Examples](zuora-aqua-connector-examples) section to experiment with the Zuora AQuA
connector.

## See Also

[Salesforce Help](https://help.salesforce.com)
