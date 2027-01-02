---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: da0da304d82e17826bd3428f8864497a648230de5d96c3994a3c7ef6b15e0e72
title: Configure an Oracle TLS Database Connection
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/db-connector/latest/database-connector-connection-secure-oracle.md
canonical_url: https://docs.mulesoft.com/db-connector/latest/database-connector-connection-secure-oracle
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e45003196c7c472ed69246cf48070f22f9dfaff3db9dc4ec7efa97b4e11112fd
description: MuleSoft Documentation Site
products:
  - Database Connector
release: "1.16"
latest: true
---
---
product: Database Connector
version: 1.16
is-latest-version: true
---

# Configure an Oracle TLS Database Connection

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for Database (Database Connector) enables you to connect to an Oracle database in
a secure way through its dedicated Oracle connection.

You can configure the following levels of security for an Oracle connection:

- TCPS - connection through secure TCP tunnel (not recommended)

- TLS - with Truststore validation only

- mTLS - with Truststore and Keystore validations

- mTLS - without user and password (role is given by certificates)

## Configure a Secure Oracle Connection

The following example shows how to configure a secure Oracle connection in Anypoint Studio:

1.  In Studio, navigate to the **Global Elements** view.

2.  Click **Create** to open the **Choose Global Type** view.

3.  In the **Filter** field, type `database`, select **Database Config** and click **OK**.

4.  In the **Database Config** window, for the **Connection** field, select **Oracle Connection**.

5.  Click **Configure** to add the required Oracle JDBC driver and select either:

    - **Use local file**  
      Install the library using a local file.

    - **Add Maven dependency**  
      Install a Maven dependency to add to the project.

6.  Set **Host** to `localhost`, **Port** to `1522`, **User** to `system`, **Password** to `oracle`,
    and **Instance**/**Service Name** to `xe`.

7.  Click **TLS**.

8.  In the **Trust Store Configuration** section, set the following fields:

    - **Path**: `<somePath>/client-truststore.jks`

    - **Password**: `somepassword`

    - **Type**: `JKS`

9.  In the **Key Store Configuration** section, set the following fields:

    - **Path**: `<somePath>/client-keystore.jks`

    - **Password**: `somepassword`

    - **Key Password**: `somepassword`

      > [!NOTE] Due to Java Secure Socket Extension (JSSE), you must set the **Password** and **Key
      > Password** fields with the same password value for the Key Store Configuration.

    - **Type**: `JKS`

10. Click **Test Connection** to confirm that Mule can connect to the database.

11. Click **OK**.

The following screenshots show the secure Oracle connection General and TLS configuration windows in
Studio:

![Secure Oracle Connection General configuration window](/mulesoft/current/en-us/db-connector/latest/_images/database-oracle-connection-secure-general.png)

In the **Configuration XML** editor, the `tls:context` configuration looks like this:

```xml
	<db:config name="oracle-mtls-with-user-pass">
		<db:oracle-connection host="localhost" port="1522" user="system" password="oracle" serviceName="XE">
			<tls:context>
				<tls:trust-store path="<somePath>/client-truststore.jks" password="<somePassword>" type="jks"/>
				<tls:key-store path="<somePath>/client-keystore.jks" password="<somePassword>" keyPassword="<somePassword>" type="jks"/>
			</tls:context>
		</db:oracle-connection>
	</db:config>
```

## Secure Oracle Connection Levels Examples

The following examples show the XML configuration for each secure Oracle connection level:

### TCPS Connection Through Secure TCP Tunnel

In the **Configuration XML** editor, the configuration looks like this:

```xml
	<db:config name="oracle-tcps">
		<db:oracle-connection host="localhost" port="1522" user="system" password="oracle" serviceName="XE" >
			<tls:context>
				<tls:trust-store insecure="true"/>
			</tls:context>
		</db:oracle-connection>
	</db:config>
```

### TLS with Truststore Validation Only

In the **Configuration XML** editor, the configuration looks like this:

```xml
	<db:config name="oracle-tls-with-truststore-only">
		<db:oracle-connection host="localhost" port="1522" user="system" password="oracle" serviceName="XE" >
			<tls:context>
				<tls:trust-store path="<somePath>/client-truststore.jks" password="<somePassword>" type="jks"/>
			</tls:context>
		</db:oracle-connection>
	</db:config>
```

### mTLS with Truststore and Keystore Validations

In the **Configuration XML** editor, the configuration looks like this:

```xml
	<db:config name="oracle-mtls-with-user-pass">
		<db:oracle-connection host="localhost" user="system" password="oracle" port="1522" serviceName="XE">
			<tls:context>
				<tls:trust-store path="<somePath>/client-truststore.jks" password="<somePassword>" type="jks"/>
				<tls:key-store path="<somePath>/client-keystore.jks" password="<somePassword>" keyPassword="<somePassword>" type="jks"/>
			</tls:context>
		</db:oracle-connection>
	</db:config>
```

### mTLS without User and Password

Note that for this configuration the role is given by certificates. In the **Configuration XML**
editor, the configuration looks like this:

```xml
	<db:config name="oracle-mtls-with-user-pass">
		<db:oracle-connection host="localhost" port="1522" serviceName="XE">
			<tls:context>
				<tls:trust-store path="<somePath>/client-truststore.jks" password="<somePassword>" type="jks"/>
				<tls:key-store path="<somePath>/client-keystore.jks" password="<somePassword>" keyPassword="<somePassword>" type="jks"/>
			</tls:context>
		</db:oracle-connection>
	</db:config>
```

## See Also

- [Database Connector Reference](https://docs.mulesoft.com/db-connector/latest/database-documentation)

- [Configure TLS with Keystores and Truststores](https://docs.mulesoft.com/mule-runtime/latest/tls-configuration)

- [Salesforce Help](https://help.salesforce.com)
