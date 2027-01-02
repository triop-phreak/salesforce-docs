---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9acae592b86cac8a12b17d0b3c683c1f16d7d37cb97e05e0df503b1dc631cd94
title: Upgrading and Migrating Microsoft Dynamics NAV Connector to Version 3.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/microsoft-dynamics-nav-connector/3.0/ms-dynamics-nav-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/microsoft-dynamics-nav-connector/3.0/ms-dynamics-nav-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3d8ae24f6a113015ae1fbf69bac8186724f414107874eb0c912ba1a934846096
description: MuleSoft Documentation Site
products:
  - Microsoft Dynamics NAV Connector
release: "3.0"
latest: false
---
---
product: Microsoft Dynamics NAV Connector
version: 3.0
---

# Upgrading and Migrating Microsoft Dynamics NAV Connector to Version 3.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Upgrade Anypoint Connector for Microsoft Dynamics NAV Connector to version 3.x.

## Supported Upgrade Paths

<table><colgroup><col> <col></colgroup><thead><tr><th>From Version</th><th>To Version</th></tr></thead><tbody><tr><td><div><div><p>2.x</p></div></div></td><td><div><div><p>3.x</p></div></div></td></tr></tbody></table>

## Changes in This Release

To support Microsoft Dynamics NAV Connector in CloudHub 2.0, the client must provide SOAP requests
in raw XML format instead of using Plain Old Java Objects (POJOs).

Follow these steps to send or receive SOAP requests in raw XML format:

1.  Make sure you have the prerequisites, such as Mule 4.6.6 or later, and obtain the WSDL file.

2.  Identify all Mule flows that use Microsoft Dynamics NAV SOAP operations.

3.  For the request body, update the content type to `application/xml` and provide SOAP requests in
    raw XML format instead of using POJOs.

    ![Page Operation Configuration](/mulesoft/current/en-us/microsoft-dynamics-nav-connector/3.0/_images/ms-dynamics-nav-page-config.png)

    XML for sending SOAP requests directly:

    ```xml
    <item:Read xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:item="urn:microsoft-dynamics-schemas/page/item_card">
          <item:No>1000</item:No>
       </item:Read>
    ```

    ![Transform message of Page Operation](/mulesoft/current/en-us/microsoft-dynamics-nav-connector/3.0/_images/ms-dynamics-nav-page-output.png)

    XML for using the DataWeave transform method to convert JSON to XML payload:

    ```xml
    <ee:transform doc:name="Transform Message" doc:id="52c376d8-70de-44b3-b388-4837f0790795">
           <ee:message>
               <ee:set-payload><![CDATA[%dw 2.0
       output application/xml
       ---
       {
           Read @("xmlns": "urn:microsoft-dynamics-schemas/page/item_card"): {
               No: 1000
           }
       }]]></ee:set-payload>
           </ee:message>
       </ee:transform>
    ```

4.  For the response body, you will receive SOAP responses in raw XML format and must handle these
    responses accordingly.

    XML of a SOAP response:

    ```xml
    <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:item="urn:microsoft-dynamics-schemas/page/item_card">
       <soapenv:Header/>
       <soapenv:Body>
          <item:Read_Result>
             <item:Item>
                <item:No>Returned_1000</item:No>
                <item:Description>Returned_Awesome_Product</item:Description>
                <item:UnitPrice>100.00</item:UnitPrice>
             </item:Item>
          </item:Read_Result>
       </soapenv:Body>
    </soapenv:Envelope>
    ```

    XML for using the DataWeave method to transform XML payload:

    ```xml
    <ee:transform doc:name="Transform Response">
        <ee:message>
            <ee:set-payload><![CDATA[%dw 2.0
    output application/java
    ns soapenv http://schemas.xmlsoap.org/soap/envelope/
    ns item urn:microsoft-dynamics-schemas/page/item_card
    ---
    payload.soapenv#Envelope.soapenv#Body.item#Read_Result.item#Item
    ]]></ee:set-payload>
        </ee:message>
    </ee:transform>
    ```

## Upgrade Prerequisites

Before you perform the upgrade, you must create a backup of your files, data, and configurations in
case you need to restore to them.

## Upgrade Steps

Follow these steps to perform the upgrade:

1.  In Anypoint Studio, create a Mule project.

2.  In the **Mule Palette** view, click **Search in Exchange**.

3.  In **Add Dependencies to Project**, enter `dynamics nav` in the search field.

4.  In **Available modules**, select **Microsoft Dynamics NAV** and click **Add**.

5.  Click **Finish**.

6.  Verify that the Microsoft Dynamics NAV Connector dependency version is `3.0.0` in the `pom.xml`
    file in the Mule project.

Studio upgrades the connector automatically.

### Verify the Upgrade

After you install the latest version of the connector, follow these steps to verify the upgrade:

1.  In Studio, verify that there are no errors in the **Problems** or **Console** views.

2.  Verify that there are no problems in the project `pom.xml` file.

3.  Test the connection to verify that the operations work.

## Troubleshoot

If there are problems with caching the parameters and caching the metadata, try restarting Anypoint
Studio.

### Revert the Upgrade

If it is necessary to revert to the previous version of Microsoft Dynamics NAV Connector, change the
`ms-dynamics-nav-connector` dependency version `3.0.0` in the project’s `pom.xml` to the previous
version.

You must update the project’s `pom.xml` in Anypoint Studio.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Microsoft Dynamics NAV Connector Reference](https://docs.mulesoft.com/microsoft-dynamics-nav-connector/3.0/ms-dynamics-nav-connector-reference)

- [Salesforce Help](https://help.salesforce.com)
