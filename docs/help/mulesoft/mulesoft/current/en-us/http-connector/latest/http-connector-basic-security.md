---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b02200bfe691de19baa31f8bbe7950fdeb3768a910272faa157fa98fa54b637f
title: Configuring Basic Security Filter for HTTP Connector
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/http-connector/latest/http-connector-basic-security.md
canonical_url: https://docs.mulesoft.com/http-connector/latest/http-connector-basic-security
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b44cd7819f5977d93dbe83ed52f0caaa36aaf4345a2c667dc0e027f584a5abe5
description: MuleSoft Documentation Site
products:
  - HTTP Connector
release: "1.12"
latest: true
---
---
product: HTTP Connector
version: 1.12
is-latest-version: true
---

# Configuring Basic Security Filter for HTTP Connector

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Consider a Mule app that exposes an API for accessing sensitive customer information, such as
personal details and order history. To secure this API, you want to implement basic security using a
username and password combination. The Anypoint Platform for HTTP (HTTP Connector) **Basic Security
Filter** operation enables you to enforce basic authentication.

The following example illustrates how to configure the **Basic Security Filter** operation to ensure
that only authorized users can access the protected API.

1.  In Anypoint Studio, add an **HTTP Listener** source to your flow. This serves as the entry point
    for incoming API requests.

2.  Drag the **Basic Security Filter** operation after the **HTTP Listener**. The operation
    validates the username and password provided in the request headers.

3.  Select the **Basic Security Filter** operation from your flow.

4.  Configure the **Basic Security Filter** operation with the authentication **Realm** and
    **Security providers**.

5.  Continue building your Mule flow by adding the logic for handling API requests, retrieving
    customer information, or performing other operations.

![HTTP Basic Security Filter configuration window in Anypoint Studio](/mulesoft/current/en-us/http-connector/latest/_images/http-basic-security.png)

In the **Configuration XML**, the configuration looks like this:

```xml
 <http:listener-config name="HTTP_Listener_config" >
		<http:listener-connection host="0.0.0.0" port="8081" />
	</http:listener-config>
	<flow name="testFlow1">
		<http:listener config-ref="HTTP_Listener_config" path="/test"/>
		<http:basic-security-filter realm="MuleRealm">
			<http:security-providers >
				<http:security-provider value="test" />
			</http:security-providers>
		</http:basic-security-filter>
        <!-- Add your API logic here -->
    </flow>
```

## See Also

- [HTTP Connector Examples](https://docs.mulesoft.com/http-connector/latest/http-connector-examples)

- [HTTP Connector Reference](https://docs.mulesoft.com/http-connector/latest/http-documentation)
