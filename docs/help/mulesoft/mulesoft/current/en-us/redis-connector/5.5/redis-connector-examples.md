---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bd8b4872bdcb2a2fc4d9d397631310780439156529ff8579a4f11c09dcf641cf
title: Redis Connector 5.5 Examples
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/redis-connector/5.5/redis-connector-examples.md
canonical_url: https://docs.mulesoft.com/redis-connector/5.5/redis-connector-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 984dab2dbbd963dc32e19b92f954c2aa9c9309c21bb034e0ea6e0a22241e5820
description: MuleSoft Documentation Site
products:
  - Redis Connector
release: "5.5"
latest: false
---
---
product: Redis Connector
version: 5.5
---

# Redis Connector 5.5 Examples

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The following examples show how to use Redis Connector to set a key value on the Redis server and
how to use Redis Connector as a custom object store in a Mule app.

## Set a Key Value on the Redis Server

The following screenshot shows the flow for this example:

![Studio flow with Listener, Set, and Set Payload](/mulesoft/current/en-us/redis-connector/5.5/_images/redis-set-raw-flow.png)

To use Anypoint Studio to set a key value on the Redis server:

1.  Create a new Mule project by clicking **File** > **New** > **Mule Project**.

2.  Enter a name for the new project and click **Finish**.

3.  In the **Mule Palette** view, select **HTTP** > **Listener** and drag it to the Studio canvas.

    HTTP Listener is the entry point for the flow and provides the key and its value.

4.  Click the plus sign (+) next to the **Connector Configuration** field.

5.  Leave the default configuration and click **OK**.

6.  Set the **Path** field to `/`.

7.  In the **Mule Palette** view, search for `redis` and drag the **Set** operation to the right of
    **Listener**.

    The **Set** operation sends data to the Redis server.

8.  Set the properties for the **Set** operation as follows:

    - Set the **Display Name** field to `Set value for key into Redis`.

    - Set the **Key** field to `#[payload.key]`.

    - Set the **Value** field to `#[payload.value]`:

      ![Set operation properties window on General tab](/mulesoft/current/en-us/redis-connector/5.5/_images/redis-set-config.png)

9.  In the **Mule Palette** view, search for `payload` and drag the **Set Payload** component to the
    right of **Set value for key into Redis** on the Studio canvas.

    The **Set Payload** component creates the response for the incoming HTTP request.

10. Set the **Set Payload** properties as follows:

    - Set the **Display Name** field to `Set value response`.

    - Set the **Value** field to `Successfully set value: #[payload.value] to key: #[payload.key]`:

      ![Set Payload properties window on General tab](/mulesoft/current/en-us/redis-connector/5.5/_images/redis-set-response-config.png)

11. Save your changes and deploy the app by right-clicking the Studio canvas and selecting **Run
    project <project name>**.

12. When the app is running, use an HTTP client app to send a POST request to `localhost:8081/` with
    content-type `application/x-www-form-urlencoded` and a body in `url-encoded` format.

    The request body should contain a key and value:

    `curl -X POST -d "key=test-key" -d "value=test-value" localhost:8081/`

The XML for this example should look like this:

```text
<?xml version="1.0" encoding="UTF-8"?>

<mule xmlns:redis="http://www.mulesoft.org/schema/mule/redis"
        xmlns:tracking="http://www.mulesoft.org/schema/mule/ee/tracking"
        xmlns:http="http://www.mulesoft.org/schema/mule/http"
        xmlns="http://www.mulesoft.org/schema/mule/core"
        xmlns:doc="http://www.mulesoft.org/schema/mule/documentation"
        xmlns:spring="http://www.springframework.org/schema/beans"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="
http://www.mulesoft.org/schema/mule/http http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd http://www.springframework.org/schema/beans
        http://www.springframework.org/schema/beans/spring-beans-current.xsd
        http://www.mulesoft.org/schema/mule/core
        http://www.mulesoft.org/schema/mule/core/current/mule.xsd
        http://www.mulesoft.org/schema/mule/http
        http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd
        http://www.mulesoft.org/schema/mule/ee/tracking
        http://www.mulesoft.org/schema/mule/ee/tracking/current/mule-tracking-ee.xsd
        http://www.mulesoft.org/schema/mule/redis
        http://www.mulesoft.org/schema/mule/redis/current/mule-redis.xsd">
    <redis:config
            name="Redis__Configuration"
            host="${config.host}"
            connectionTimeout="${config.connectionTimeout}"
            port="${config.port}"
            doc:name="Redis: Configuration"/>
​
    <http:listener-config name="HTTP_Listener_config" doc:name="HTTP Listener config" basePath="/">
		<http:listener-connection host="0.0.0.0" port="8081" />
	</http:listener-config>
	<flow name="set-flow">
        <http:listener
                config-ref="HTTP_Listener_config"
                path="/"
                doc:name="Set value HTTP endpoint"/>
        <redis:set
                config-ref="Redis__Configuration"
                key="#[payload.key]"
                value="#[payload.value]"
        doc:name="Set value for key into Redis">
			<redis:value ><![CDATA[payload.key]]></redis:value>
		</redis:set>
        <set-payload
         value="Successfully set value: #[payload.value] to key: #[payload.key]"
         doc:name="Set value response"/>
    </flow>
</mule>
```

## Use Redis Connector as a Custom Object Store

In Studio to configure Redis Connector as a custom object store in a Mule app:

1.  Add the Redis namespace to the `<mule>` element:

    ```none
    xmlns:redis="http://www.mulesoft.org/schema/mule/redis"
    ```

2.  Add the location of the Redis schema referred to by the Redis namespace:

    ```text
    http://www.mulesoft.org/schema/mule/redis
    http://www.mulesoft.org/schema/mule/redis/current/mule-redis.xsd
    ```

3.  Add the HTTP namespace to the `<mule>` element:

    ```none
    xmlns:http="http://www.mulesoft.org/schema/mule/http"
    ```

4.  Add the location of the HTTP schema referred to by the HTTP namespace:

    ```text
    http://www.mulesoft.org/schema/mule/http
    http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd
    ```

5.  Add the object store namespace to the `<mule>` element:

    ```none
    xmlns:os="http://www.mulesoft.org/schema/mule/os"
    ```

6.  Add the location of the object store schema referred to by the object store’s namespace:

    ```text
    http://www.mulesoft.org/schema/mule/os
    http://www.mulesoft.org/schema/mule/os/current/mule-os.xsd
    ```

7.  Using the Studio XML editor, add an `<os:config>` element to your project and configure it to
    contain a Redis connection type (`clustered-connection` or `nonclustered-connection`).

    ```xml
    <os:config name="ObjectStore_Config">
         <redis:nonclustered-connection host="${redis.host}"/>
    </os:config>
    ```

8.  Add an `<os:object-store>` element to your project and configure it to reference the
    configuration created previously:

    ```xml
    <os:object-store
    	name="Object_store"
    	config-ref="ObjectStore_Config"
    	maxEntries="1"
    	entryTtl="60"
    	expirationInterval="10"
    	expirationIntervalUnit="SECONDS"/>
    ```

9.  Add an `<http:listener-config>` element to your project and configure its attributes:

    ```xml
    <http:listener-config
    	name="HTTP_Listener_Configuration"
    	host="0.0.0.0"
     	port="8081" doc:name="Listener"/>
    ```

10. Add an empty `<flow>` element to your project:

    ```xml
    <<flow> name="set-flow">
    </flow>
    ```

11. Within the `<flow>` element, add an `<http:listener>` element:

    ```xml
    <http:listener config-ref="HTTP_Listener_Configuration" path="/" />
    ```

12. Within the `<flow>` element, add an `<os:store>` element after the `<http:listener>` element and
    configure `<os:store>` to use the object store created previously:

    ```xml
    <os:store
    	key="#[attributes.queryParams.key]"
    	objectStore="Object_store"
    	failIfPresent="true"
    	failOnNullValue="false">
    	<os:value ><![CDATA[#[attributes.queryParams.value]]]></os:value>
    </os:store>
    ```

    When you’re done, the XML file should look like this:

    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    ​
    <mule xmlns:ee="http://www.mulesoft.org/schema/mule/ee/core"
            xmlns:http="http://www.mulesoft.org/schema/mule/http"
            xmlns:os="http://www.mulesoft.org/schema/mule/os"
            xmlns:redis="http://www.mulesoft.org/schema/mule/redis"
            xmlns="http://www.mulesoft.org/schema/mule/core"
            xmlns:doc="http://www.mulesoft.org/schema/mule/documentation"
            xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
            xsi:schemaLocation="
    http://www.mulesoft.org/schema/mule/http http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd
            http://www.mulesoft.org/schema/mule/ee/core
            http://www.mulesoft.org/schema/mule/ee/core/current/mule-ee.xsd
            http://www.mulesoft.org/schema/mule/core
            http://www.mulesoft.org/schema/mule/core/current/mule.xsd
            http://www.mulesoft.org/schema/mule/redis
            http://www.mulesoft.org/schema/mule/redis/current/mule-redis.xsd
            http://www.mulesoft.org/schema/mule/os
            http://www.mulesoft.org/schema/mule/os/current/mule-os.xsd
            http://www.mulesoft.org/schema/mule/http
            http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd">
    ​
            <http:listener-config name="HTTP_Listener_config">
                    <http:listener-connection
                    host="0.0.0.0"
                    port="8081" />
            </http:listener-config>
    ​
            <os:object-store
                    name="Object_store"
                    config-ref="ObjectStore_Config"
                    maxEntries="1"
                    entryTtl="60"
                    expirationInterval="10"
                    expirationIntervalUnit="SECONDS"/>
    ​
            <os:config name="ObjectStore_Config">
            <redis:nonclustered-connection
                            host="${redis.host}"/>
                </os:config>
    ​
            <flow name="StoreFlow" >
            <http:listener
                    doc:name="Listener"
                    config-ref="HTTP_Listener_config"
                            path="/store"/>
    		<os:store
                            doc:name="Store"
                            key="#[attributes.queryParams.key]"
                            objectStore="Object_store"
                            failIfPresent="true"
                            failOnNullValue="false">
                    <os:value ><![CDATA[#[attributes.queryParams.value]]]></os:value>
            </os:store>
                </flow>
    </mule>
    ```

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
