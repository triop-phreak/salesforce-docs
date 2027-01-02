---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a8b9623c42c732d27281e766f8734addceb78b8dee057ebcba0dfec817c5b54b
title: SAP Concur Connector 4.2
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/sap-concur-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/sap-concur-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0d9eaf93e63df9d8d9e4123adcba31f5065683f88e87dd456a70a3111cea15d1
description: MuleSoft Documentation Site
products:
  - SAP Concur Connector
release: "4.2"
latest: true
---
---
product: SAP Concur Connector
version: 4.2
is-latest-version: true
---

# SAP Concur Connector 4.2

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for SAP Concur (Concur Connector) is a SaaS provider from SAP for integrated
travel and expense management solutions.

Concur Connector operates as a bidirectional gateway between instances of Concur and Mule runtime
engine (Mule). Concur Connector is a closed-source connector that supports SOAP and REST calls to
Concur APIs.

Release Notes:
[SAP Concur Connector Release Notes](https://docs.mulesoft.com/release-notes/connector/sap-concur-connector-release-notes-mule-4)  
Exchange:
[SAP Concur Connector](https://www.mulesoft.com/exchange/com.mulesoft.connectors/mule-sap-concur-connector/)

## Before You Begin

To use this information, you should be familiar with SAP Concur, Mule, Anypoint Connectors, Anypoint
Studio, Mule concepts, elements in a Mule flow, and Global Elements.

You need login credentials to test your connection to your target resource.

For software requirements and compatibility information, see the Connector Release Notes.

## POM File Information

```xml
<dependency>
  <groupId>org.mule.modules</groupId>
  <artifactId>mule-module-concur</artifactId>
  <version>x.y.z</version>
  <classifier>mule-plugin</classifier>
</dependency>
```

Replace `x.y.z` with the version that corresponds to the connector you are using.

To obtain the most up-to-date `pom.xml` file information, access the connector in
[Anypoint Exchange](https://www.mulesoft.com/exchange/) and click **Dependency Snippets**.

## About Concur API Availability

Review the SAP Concur Connector Reference for the supported API.

## Add the Connector to a Studio Project

Anypoint Studio provides two ways to add the connector to your Studio project: from the Exchange
button in the Studio taskbar or from the Mule Palette view.

### Add the Connector Using Exchange

1.  In Studio, create a Mule project.

2.  Click the Exchange icon **(X)** in the upper-left of the Studio task bar.

3.  In Exchange, click **Login** and supply your Anypoint Platform username and password.

4.  In Exchange, search for "concur".

5.  Select the connector and click **Add to project**.

6.  Follow the prompts to install the connector.

### Add the Connector in Studio

1.  In Studio, create a Mule project.

2.  In the Mule Palette view, click **(X) Search in Exchange**.

3.  In **Add Modules to Project**, type "concur" in the search field.

4.  Click this connector’s name in **Available modules**.

5.  Click **Add**.

6.  Click **Finish**.

## Example Use Case

This guide presents two of many use cases you might have for the Concur connector in your
organization: getting a list of lists and retrieving quickexpenses. You may jump ahead and paste the
code for the flows into the XML Editor in Studio after you download the Concur connector and create
a global element to reference your Concur instance credentials.

### Get List Items

After creating a new project and a Concur global element:

1.  Add a new flow element by dragging it from the palette and give a name to the flow, such as
    `getlists`.

2.  Drag an HTTP Listener into your flow from the palette.

3.  Double-click the HTTP Listener and click the green plus sign next to the Connector Configuration
    dropdown and set the Host to localhost, and the Port to 8081.

4.  Click OK to close the properties window, then enter getlists as the value in the Path field in
    this HTTP listener’s Basic Settings section.

5.  Add a Concur connector to the new flow, select the connector configuration, and select the **Get
    list items** operation.

6.  Finally, add a Transform Message transformer to the flow.

7.  For reference you may check the particular getlists flow within the example XML code further
    down.

To execute the flow and check the outcome:

1.  Right-click the project in the Package Explorer, and click Run As > Mule Application.

2.  Check that the application has started by monitoring the Studio console.

3.  Open the browser and go to `http://localhost:8081/getlists`.

4.  You should receive a JSON response like this:

    ```json
    {
        "Items": [
            {
                "ListID": "gWjM8QmJmOqZnW2i9MaJqJgAMhR$sGXQ$seYQ",
                "Name": "American Express Travel",
                "ParentID": null,
                "Level1Code": "American Express Travel",
                "Level2Code": null,
                "Level3Code": null,
                "Level4Code": null,
                "Level5Code": null,
                "Level6Code": null,
                "Level7Code": null,
                "Level8Code": null,
                "Level9Code": null,
                "Level10Code": null,
                "IsDeleted": false,
                "ID": "gWgUluaspXXNeeNwsbk6mGsqOlp0pxJyRWQ",
                "URI": "https://implementation.concursolutions.com/api/v3.0/common/listitems/gWgUluaspXXNeeNwsbk6mGsqOlp0pxJyRWQ"
            },
    …..
    ```

5.  Click the stop button to halt the server running the application.

### Create a Quick Expense

1.  Add a new flow element by dragging it from the palette and name it getquickexpenses.

2.  Add an HTTP Listener to your flow by dragging it from the palette.

3.  Use the configuration from the first demo, or if you did not create that flow, click the green
    plus sign next to Connector Configuration for the HTTP endpoint and enter localhost as the Host
    and 8081 for the Port.

4.  Click OK to close the properties window, then enter getquickexpenses as the value in the Path
    field in this HTTP listener’s Basic Settings section.

5.  Add the Concur connector to the new flow, referencing a global element from the Connector
    Configuration and set an Operation to perform and any other properties you require.

6.  Finally, add an Transform Message transformer link in the previous example.

To execute the flow and check the outcome, perform the following steps:

1.  Right-click the project in the Package Explorer > Run As > Mule Application

2.  Check the console to see when the application starts.

3.  Open the browser and go to `http://localhost:8081/getquickexpenses`

4.  You should receive a JSON response like this:

    ```json
    {"items":{"quickExpense":[{"comment":"","currencyCode":"USD","expenseTypeCode":"UNDEF","expenseTypeName":"Undefined","id":"gWr7TiTHdIi5fyWCPBRPtqjeCIWyv2w","locationName":"","ownerLoginID":"","ownerName":"Unknown","paymentTypeCode":"PENDC","receiptImageID":"","transactionAmount":111.0,"transactionDate":"2018-07-21T00:00:00","uri":"https://www.concursolutions.com/api/v3.0/expense/quickexpenses/gWr7TiTHdIi5fyWCPBRPtqjeCIWyv2w","vendorDescription":""},
    {"comment":"","currencyCode":"USD","expenseTypeCode":"UNDEF","expenseTypeName":"Undefined","id":"gWr7TiTXbQ47PtJ$pVkr6CzbLeRVRPww","locationName":"","ownerLoginID":"","ownerName":"Unknown","paymentTypeCode":"PENDC","receiptImageID":"","transactionAmount":111.0,"transactionDate":"2018-07-21T00:00:00","uri":"https://www.concursolutions.com/api/v3.0/expense/quickexpenses/gWr7TiTXbQ47PtJ$pVkr6CzbLeRVRPww","vendorDescription":""},
    ```

5.  Click the stop button to halt the server running the application.

## See Also

- [Concur](https://www.concur.com/?&cookie_preferences=cpra)

- [Expense Report Resource page](https://developer.concur.com/api-reference/expense/expense-report/reports.html)

- [Salesforce Help](https://help.salesforce.com)
