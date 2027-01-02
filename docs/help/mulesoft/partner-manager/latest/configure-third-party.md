---
product: Partner Manager
version: 2.x
is-latest-version: true
---

# Configuring and Managing Third-Party Connections

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

If your partners use third-party service providers such as VANs or 3PLs (third-party logistics
providers) who manage the B2B connectivity with your organization on behalf of your partners, you
can create a third-party connection to manage configurations such as the endpoints, identifiers, and
certificates of the third-party provider.

Use the **Partners** page to create and manage third-party connections. From this page, you can:

- [Create a new third-party connection](create-third-party).

- [Add the EDI and AS2 identifiers](partner-manager-identifiers) used by the third-party connection.

- [Manage the digital certificates](manage-partner-certificates) associated with the third-party
  connection.

- [Create](create-endpoint) and manage source and target endpoints owned by the third-party
  connection.

- [Modify third-party connection settings](modify-third-party-settings).

- [Delete a third-party connection](delete-third-party).

After you create a third-party connection, you can select the endpoints and identifiers configured
for that connection in message flows created for your partners.

## See Also

- [Creating Endpoints](create-endpoint)

- [Creating Inbound Message Flows](create-inbound-message-flow)

- [Creating Outbound Message Flows](create-outbound-message-flow)

- [Troubleshooting Anypoint Partner Manager](troubleshooting)
