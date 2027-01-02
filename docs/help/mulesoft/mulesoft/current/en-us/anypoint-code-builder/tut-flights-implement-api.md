---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 14854355f0aa6fdb014a44b424254d78a2b41561c3e4daa51afa69eb51beb4eb
title: Implement the American Flights API
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-code-builder/tut-flights-implement-api.md
canonical_url: https://docs.mulesoft.com/anypoint-code-builder/tut-flights-implement-api
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 32c8a97f37dbea9fb5b2c08658ce85c03d24356dc1731917190bd8eac9ebfbc9
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
---
product: Anypoint Code Builder
---

# Implement the American Flights API

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

After designing and publishing your API specification, you’re ready to implement it in Anypoint Code
Builder. At this stage of the tutorial, you already have an API specification for the American
Flights API published to Anypoint Exchange, and you’re working in the same workspace where you build
the integration.

To implement the API, you scaffold the API specification into an integration project. Scaffolding
generates the API interface based on the specification, creating the flows and configuration that
you then extend with application logic.

## Scaffold the American Flights API into an Integration Project

Now that the American Flights API specification is available in Anypoint Exchange, scaffold it into
a new integration project to generate the API interface.

Use MuleSoft Vibes to scaffold the locally generated API Spec by sending the following message:

```command
Scaffold the american-flights-api.yaml API spec.
```

### Manually Scaffold the API Spec from Exchange

If you prefer not to use MuleSoft Vibes, manually implement your published API spec from Exchange:

1.  In the activity bar, click the ![](/mulesoft/current/en-us/anypoint-code-builder/_images/icon-ms-logo.png) (**Anypoint Code Builder**) icon.

2.  From **Create**, click **Implement an API**.

    ![The Anypoint Code Builder panel with the Create and Import options, including Implement an API](/mulesoft/current/en-us/anypoint-code-builder/_images/tut-flights-create-import-menu.png)

3.  In the **Implement an API Specification** tab that opens:

    1.  Provide a new name for the implementation project.

    2.  Select or create a new project location.

    3.  In the search box, type `American Flights API`, or the name you used when creating the
        specification, and press Enter.

    4.  Find your API specification on Anypoint Exchange, and click **Add Asset** to insert the API
        name into the field.

    5.  Select an existing workspace, or create a new one by providing a name and a location.

    6.  Click **Create Project** to start scaffolding the specification into a new implementation
        project.

    7.  If you see this notification, trust your workspace by clicking **Manage** then **Trust**.

        ![The workspace trust notification with Manage and Trust options](/mulesoft/current/en-us/anypoint-code-builder/_images/tut-flights-restricted-banner.png)

### Verify the Scaffolded Project

After scaffolding completes, confirm that the generated project contains listener configuration,
APIKit router flows, flows associated with API methods, and error handlers.

![Flow list showing the scaffolded american-flights-api-main flow with a Listener and Router, alongside error handler flows](/mulesoft/current/en-us/anypoint-code-builder/_images/tut-flights-flow-list-view.png)

## Connect to a Database Using the Database Connector

Add and configure a Database Select operation to retrieve flight data from a database.

1.  Open the `get:\flights:american-flights-api-config` flow.

    If you don’t see the flow list, click **Show flow list** to display it.

    ![The Show flow list button in Anypoint Code Builder used to display the list of flows in the canvas](/mulesoft/current/en-us/anypoint-code-builder/_images/tut-flights-show-flow-list.png)

2.  Click **Add Component** (**+**) before the existing **Transform Message** and select
    **Connectors > Database > Select**.

    If there’s no **Transform Message**, add the **Database - Select** component at the beginning of
    the flow. You add or configure the Transform Message component later in this section.

3.  Click the **Select** component to open its properties panel.

4.  Click **Edit name** (![The Edit Name icon.](/mulesoft/current/en-us/anypoint-code-builder/_images/icon-edit.svg)), change it to `All Flights`,
    then click **Apply** (![The Apply icon.](/mulesoft/current/en-us/anypoint-code-builder/_images/icon-apply.svg)).

5.  In the **Select** component properties, click **Add New Connection** next to **Connection
    Config**.

    ![Database - Select properties panel with the Add New Connection link next to Connection Config](/mulesoft/current/en-us/anypoint-code-builder/_images/tut-flights-db-select-add-connection.png)

6.  Set the connection to **MySQL Connection**.

    ![Connection Config dialog with Name set to Config and Connection set to MySQL Connection](/mulesoft/current/en-us/anypoint-code-builder/_images/tut-flights-db-mysql-connection.png)

7.  Click **Configure library** next to **MySQL JDBC Driver**.

    ![Required Libraries section with the Configure library option next to MySQL JDBC Driver](/mulesoft/current/en-us/anypoint-code-builder/_images/tut-flights-db-configure-library.png)

8.  In the **Select Library Source** drop-down menu, select **Maven Dependency**.

    ![Select Library Source drop-down menu set to Maven Dependency](/mulesoft/current/en-us/anypoint-code-builder/_images/tut-flights-db-library-source-maven.png)

9.  Enter `mysql:` in the **Search Maven Central Repository** text field, and select
    **mysql:mysql-connector-java** in the results.

    ![Search Maven Central Repository results showing mysql:mysql-connector-java and other matches](/mulesoft/current/en-us/anypoint-code-builder/_images/tut-flights-db-maven-search-results.png)

10. Enter `8.0.30` in the **Version** text field, and click **Apply**.

11. Confirm that the MySQL JDBC Driver is set.

    ![Required Libraries section confirming MySQL JDBC Driver is set to mysql:mysql-connector-java:8.0.30](/mulesoft/current/en-us/anypoint-code-builder/_images/tut-flights-db-driver-configured.png)

12. Set the following configuration values:

    <table><colgroup><col> <col></colgroup><thead><tr><th>Field Name</th><th>Field Value</th></tr></thead><tbody><tr><td><div><div><p><strong>Host</strong></p></div></div></td><td><div><div><p><code>iltdb.mule-training.com</code></p></div></div></td></tr><tr><td><div><div><p><strong>Port</strong></p></div></div></td><td><div><div><p><code>3306</code></p></div></div></td></tr><tr><td><div><div><p><strong>User</strong></p></div></div></td><td><div><div><p><code>mule</code></p></div></div></td></tr><tr><td><div><div><p><strong>Password</strong></p></div></div></td><td><div><div><p><code>mule</code></p></div></div></td></tr><tr><td><div><div><p><strong>Database</strong></p></div></div></td><td><div><div><p><code>training</code></p></div></div></td></tr></tbody></table>

    ![Connection Config dialog with Host, Port, User, Password, and Database fields set](/mulesoft/current/en-us/anypoint-code-builder/_images/tut-flights-db-select-query.png)

13. Click **Test Connection** and confirm that you see a **Connection is valid** message.

    ![Connection is valid confirmation message](/mulesoft/current/en-us/anypoint-code-builder/_images/tut-flights-db-connection-valid.png)

    > [!TIP] If the test fails, verify the connection details and retry. If you are using a VPN,
    > confirm that it is not preventing the connection to the MySQL database.

14. Click **Apply** and close the **Database - Select** config tab.

15. In the **Database - Select** properties panel, add this query in the **SQL Query Text** field:

    ```sql
    SELECT * FROM american
    ```

    ![Database - Select properties panel with the General tab showing the SQL Query Text field set to SELECT \* FROM american](/mulesoft/current/en-us/anypoint-code-builder/_images/tut-flights-db-connection-config.png)

    This query selects all records from the `american` table.

16. Locate the **Transform Message** component after the **All Flights** Database Select.

    If there’s no **Transform Message** component there, click **Add Component** (**+**) after **All
    Flights** and select **Core Processors > Components > Transform Message**.

    ![The get:\\flights:american-flights-api-config flow with an All Flights Database Select component followed by a Transform Message component](/mulesoft/current/en-us/anypoint-code-builder/_images/tut-flights-db-flow-overview.png)

17. Click the **Transform Message** component to open its properties panel.

18. In the **Inline Script** field, set the script to:

    ```dataweave
    %dw 2.0
    output application/json
    ---
    payload
    ```

[Design and Publish the American Flights API Specification](https://docs.mulesoft.com/anypoint-code-builder/tut-flights-design-api)
[Validate Input Parameters and Transform Flight Data](https://docs.mulesoft.com/anypoint-code-builder/tut-flights-validate-transform-data)
