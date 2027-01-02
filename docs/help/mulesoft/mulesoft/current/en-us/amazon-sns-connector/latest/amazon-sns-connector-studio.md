---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8522f449472ed77f4d1394e6ad593c15740c63795839454b5a68fa3c589a49b1
title: Amazon SNS 4.8 Studio Configuration
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/amazon-sns-connector/latest/amazon-sns-connector-studio.md
canonical_url: https://docs.mulesoft.com/amazon-sns-connector/latest/amazon-sns-connector-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d5149bfe002e202f6cf3d71fb740843de1c09b4144d74c486cc84a76fce1c754
description: MuleSoft Documentation Site
products:
  - Amazon SNS Connector
release: "4.8"
latest: true
---
---
product: Amazon SNS Connector
version: 4.8
is-latest-version: true
---

# Amazon SNS 4.8 Studio Configuration

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To install and configure Anypoint Connector for Amazon SNS (Amazon SNS Connector) in Anypoint
Studio:

1.  Install the connector.

2.  Configure an input source for the connector.

3.  Configure the connector.

## Install the Connector in Studio Using Exchange

1.  In Studio, create a Mule project.

2.  Click the Exchange **(X)** icon in the Studio task bar.

3.  In Exchange, click **Login** and supply your Anypoint Platform username and password.

4.  In Exchange, search for **Amazon SNS Connector**.

5.  Select **Amazon SNS Connector** and click **Add to project**.

6.  Follow the prompts to install the connector.

## Install the Connector in Studio

1.  In Studio, create a Mule Project.

2.  In the Mule Palette, click **(X) Search in Exchange**.

3.  In **Add Modules to Project**, type the name of the connector in the search field.

4.  Click the connector name in **Available modules**.

5.  Click **Add**.

6.  Click **Finish**.

## Configure an Input Source

Configure an input source for the connector, such as an **HTTP Listener** or **Scheduler**.

## Configure the Connector

To use Amazon SNS Connector in your Mule app, configure a global Amazon SNS element that can be used
by all Amazon SNS Connectors in the application.

1.  Drag a connector operation into the Studio canvas.

2.  Click the **Global Elements** tab at the base of the canvas, and then click **Create**.

3.  In the **Choose Global Type** window, expand **Connector Configuration**, and click **Amazon SNS
    configuration**:

    ![Global Element Configuration Wizard](/mulesoft/current/en-us/amazon-sns-connector/latest/_images/amazon-sns-config-global-wizard.png)

4.  Click **OK**.

5.  Specify the global element properties:

    ![Global Element Properties](/mulesoft/current/en-us/amazon-sns-connector/latest/_images/amazon-sns-global-config.png)

6.  Configure the parameters as follows:

    <table><colgroup><col> <col></colgroup><thead><tr><th>Parameter</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><strong>Name</strong></p></div></div></td><td><div><div><p>Name by which the configuration is referenced</p></div></div></td></tr><tr><td><div><div><p><strong>Session Token</strong></p></div></div></td><td><div><div><p>Session token provided by AWS Security Token Service (STS)</p></div></div></td></tr><tr><td><div><div><p><strong>Test Topic</strong></p></div></div></td><td><div><div><p>Topic used to test the connection</p></div></div></td></tr><tr><td><div><div><p><strong>Access Key</strong></p></div></div></td><td><div><div><p>Alphanumeric text string that uniquely identifies the user who owns the account</p></div></div></td></tr><tr><td><div><div><p><strong>Secret Key</strong></p></div></div></td><td><div><div><p>Key that plays the role of a password</p></div></div></td></tr><tr><td><div><div><p><strong>Try Default AWS Credentials Provider Chain</strong></p></div></div></td><td><div><div><p>Checkbox that controls whether temporary credentials should be used</p></div></div></td></tr><tr><td><div><div><p><strong>Region Endpoint</strong></p></div></div></td><td><div><div><p>Topic region endpoint</p></div></div></td></tr><tr><td><div><div><p><strong>Globally Defined Default Topic Arn</strong></p></div></div></td><td><div><div><p>Topic ARN to test the connectivity</p></div></div></td></tr></tbody></table>

7.  Retain the default entries for the **Proxy**, **Security**, and **Advanced** tabs.

8.  Click **Test Connection** to confirm that the parameters of your global configuration are
    accurate, and that Mule is able to successfully connect to your instance of Amazon SNS.

9.  Click **OK**.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
