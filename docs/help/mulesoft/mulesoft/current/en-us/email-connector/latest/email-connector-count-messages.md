---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 81ff07761aa77a70b07dc1d67b5c101dbfc8aa58a9d1ab0780041093efa2d06b
title: Count Messages with Email Connector
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/email-connector/latest/email-connector-count-messages.md
canonical_url: https://docs.mulesoft.com/email-connector/latest/email-connector-count-messages
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6614af3d81ceacacd6a7dbd34a3056b5fd0adced48a63ea6880705bda410457b
description: MuleSoft Documentation Site
products:
  - Email Connector
release: "1.8"
latest: true
---
---
product: Email Connector
version: 1.8
is-latest-version: true
---

# Count Messages with Email Connector

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Email (Email Connector) provides the **Count messages - IMAP** and **Count
messages - POP3** operations, which get the total amount of messages in a specified mailbox folder.

## Configure Count Messages - IMAP Operation

The following example shows how to configure the **Count messages - IMAP** operation:

1.  Create a new Mule project in Studio.

2.  Drag an HTTP **Listener** source to the canvas.

3.  On the **Listener** configuration screen, click the plus sign (**+**) next to the **Connector
    configuration** field to configure a global element for the operation.

4.  Configure the required HTTP **Listener** connection fields and click **OK**.

5.  Set **Path** to `/count`.

6.  Drag the **Count messages - IMAP** operation to the right of HTTP **Listener**.

7.  On the **Count messages - IMAP** configuration screen, click the plus sign (**+**) next to the
    **Connector configuration** field to configure a global element for the operation.

8.  Set the following fields:

    - **Host**: `192.168.0.1`

    - **User**: `usertest`

    - **Host**: `userpass`

9.  Click **OK**.

10. For **Mailbox folder**, click **fx** to switch to literal mode and set it to
    `vars.mailboxFolder`.

11. Set **Count filter** to any of the following options:

    - **ALL (Default)**

    - **DELETED**

    - **NEW**

    - **UNREAD**

![Count messages - IMAP operation configuration with Count filter field set to NEW](/mulesoft/current/en-us/email-connector/latest/_images/email-count-messages-imap.png)

In the **Configuration XML** editor, the `email:count-messages-imap` configuration looks like this:

```xml
<?xml version="1.0" encoding="UTF-8"?>

<mule xmlns:http="http://www.mulesoft.org/schema/mule/http" xmlns:file="http://www.mulesoft.org/schema/mule/file"
	xmlns:email="http://www.mulesoft.org/schema/mule/email"
	xmlns="http://www.mulesoft.org/schema/mule/core" xmlns:doc="http://www.mulesoft.org/schema/mule/documentation" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.mulesoft.org/schema/mule/core http://www.mulesoft.org/schema/mule/core/current/mule.xsd
http://www.mulesoft.org/schema/mule/email http://www.mulesoft.org/schema/mule/email/current/mule-email.xsd
http://www.mulesoft.org/schema/mule/file http://www.mulesoft.org/schema/mule/file/current/mule-file.xsd
http://www.mulesoft.org/schema/mule/http http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd">
	<email:imap-config name="Email_IMAP"  >
		<email:imap-connection host="192.168.0.1" user="usertest" password="userpass" />
	</email:imap-config>
	<http:listener-config name="HTTP_Listener_config" >
		<http:listener-connection host="0.0.0.0" port="8081" />
	</http:listener-config>
	<flow name="email1Flow"  >
		<http:listener config-ref="HTTP_Listener_config" path="/count"/>
		<email:count-messages-imap doc:name="Count messages - IMAP" config-ref="Email_IMAP" mailboxFolder="#[vars.mailboxFolder]" countFilter="NEW"/>
	</flow>
</mule>
```

## Configure Count Messages - POP3 Operation

The following example shows how to configure the **Count messages - POP3** operation:

1.  Create a new Mule project in Studio.

2.  Drag an HTTP **Listener** source to the canvas.

3.  On the **Listener** configuration screen, click the plus sign (**+**) next to the **Connector
    configuration** field to configure a global element for the operation.

4.  Configure the required HTTP **Listener** connection fields and click **OK**.

5.  Set **Path** to `/count`.

6.  Drag the **Count messages - POP3** operation to the right of HTTP **Listener**.

7.  On the **Count messages - POP3** configuration screen, click the plus sign (**+**) next to the
    **Connector configuration** field to configure a global element for the operation.

8.  Set the following fields:

    - **Host**: `192.168.0.1`

    - **User**: `usertest`

    - **Host**: `userpass`

![Count messages - POP3 operation configuration](/mulesoft/current/en-us/email-connector/latest/_images/email-count-messages-pop3.png)

In the **Configuration XML** editor, the `email:count-messages-pop3` configuration looks like this:

```xml
<?xml version="1.0" encoding="UTF-8"?>

<mule xmlns:db="http://www.mulesoft.org/schema/mule/db" xmlns:http="http://www.mulesoft.org/schema/mule/http"
	xmlns:file="http://www.mulesoft.org/schema/mule/file"
	xmlns:email="http://www.mulesoft.org/schema/mule/email" xmlns="http://www.mulesoft.org/schema/mule/core" xmlns:doc="http://www.mulesoft.org/schema/mule/documentation" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.mulesoft.org/schema/mule/core http://www.mulesoft.org/schema/mule/core/current/mule.xsd
http://www.mulesoft.org/schema/mule/email http://www.mulesoft.org/schema/mule/email/current/mule-email.xsd
http://www.mulesoft.org/schema/mule/file http://www.mulesoft.org/schema/mule/file/current/mule-file.xsd
http://www.mulesoft.org/schema/mule/http http://www.mulesoft.org/schema/mule/http/current/mule-http.xsd
http://www.mulesoft.org/schema/mule/db http://www.mulesoft.org/schema/mule/db/current/mule-db.xsd">

	<http:listener-config >
		<http:listener-connection host="0.0.0.0" port="8081" />
	</http:listener-config>
	<email:pop3-config name="Email_POP3" >
		<email:pop3-connection host="192.168.0.1" user="usertest" password="userpass" />
	</email:pop3-config>
	<flow name="email1Flow" >
		<http:listener config-ref="HTTP_Listener_config" path="/count"/>
		<email:count-messages-pop3 doc:name="Count messages - POP3" config-ref="Email_POP3"/>
	</flow>
</mule>
```

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Email Connector Examples](https://docs.mulesoft.com/email-connector/latest/email-examples)

- [Salesforce Help](https://help.salesforce.com)
