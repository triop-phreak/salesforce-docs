---
product: Partner Manager
version: 2.x
is-latest-version: true
---

# Creating Endpoints

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can create new endpoints from the **Partners**, **<host>**, or third-party page, or by using the
Message Flow wizard.

## Create Endpoints from the Partners Page

Use the **Partners** page to create new send and receive endpoints owned by partners or third-party
connections:

1.  In the sidebar, select **Partners**.

2.  Select the partner or third-party connection for which to create the endpoint.

3.  In the **Endpoints** section, click **New**.

4.  In the **New Endpoint** window **Usage** field, select **Receive from partners** or **Send to
    partners**.

5.  In the **Protocol** field, select the protocol to use for the endpoint.

6.  [Configure the endpoint](#configure-endpoint) according to the endpoint type and protocol:

    - For protocols that support [endpoint partitions](endpoints#endpoint-partitions), in the
      **Partition** field, select `default` to assign the endpoint to the shared environment runtime
      application, or select a custom partition, for example, `Critical-SFTP-Outbound`, to assign
      the endpoint to an isolated runtime application with dedicated compute resources.

      Inbound AS2 and HTTP(S) receive endpoints always deploy as separate, dedicated applications
      and don’t show the **Partition** field.

    - Configure the remaining connection settings for the selected protocol, such as host, port, and
      authentication type.

7.  Click **Save**.

Ownership of endpoints is automatically assigned based on the partner or third-party connection from
which you are creating the endpoint.

Partner Manager environments support up to 2,000 endpoints. To maximize your environment’s capacity,
reuse endpoint configurations across partners and message flows.

## Create Endpoints from the Host Page

Use the **<host>** page to create new send and receive endpoints owned by the host:

1.  In the sidebar, select the host.

2.  In the **Endpoints** section, click **New**.

3.  In the **New Endpoint** window **Usage** field, select the endpoint type.

4.  In the **Protocol** field, select the protocol to use for the endpoint.

5.  [Configure the endpoint](#configure-endpoint) according to the endpoint type and protocol:

    - For protocols that support [endpoint partitions](endpoints#endpoint-partitions), select
      `default` or a custom partition configured in **Global endpoint settings** in the
      **Partition** field.

    - Configure the remaining protocol-specific connection settings.

6.  Click **Save**.

## Create Endpoints Using the Message Flow Wizard

You can use the Message Flow Wizard to create send and receive endpoints owned by hosts, partners,
or third-party connections.

For information about using the Message Flow wizard to create new endpoints, see
[Create Inbound Message Flows](create-inbound-message-flow) and
[Create Outbound Message Flows](create-outbound-message-flow).

## Protocol-Specific Endpoint Settings

The values for the endpoint’s settings vary according to the endpoint type and protocol:

- [AS2 Receive Endpoint Settings](endpoint-as2-receive)

- [AS2 Send Endpoint Settings](endpoint-as2-send)

- [FTP Receive Endpoint Settings](endpoint-ftp-receive)

- [FTP Send Endpoint Settings](endpoint-ftp-send)

- [HTTP and HTTPS Receive Endpoint Settings](endpoint-https-receive)

- [HTTP and HTTPS Send Endpoint Settings](endpoint-https-send)

- [SFTP Receive Endpoint Settings](endpoint-sftp-receive-target)

- [SFTP Send Endpoint Settings](endpoint-sftp-send)

## See Also

- [Endpoints](endpoints)

- [Deploying Receive Endpoints](deploying-receive-endpoints)

- [Modifying Endpoints](modify-endpoints)

- [Deleting Endpoints](delete-endpoints)
