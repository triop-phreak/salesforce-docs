---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 849d2aad7357711812059af290d0005703ba64d3e81bdcfed5c625ea935b933e
title: MCP for Agentforce Metadata in Managed Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/dev2gp-package-mcp-agentforce.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/dev2gp-package-mcp-agentforce.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5571086cccb00a324cfee27e4d3a9a37eea4158a03aa24aea237f4aa79a56ae
products:
  - AppExchange
---

# MCP for Agentforce Metadata in Managed Packages

Bring the capabilities of your externally hosted Model Context Protocol (MCP) servers to Agentforce by configuring, securely packaging, and distributing your MCP server registration. Learn how to set up your Salesforce DX project and create the MCP server registration.

See [MCP for Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_mcp.htm&type=5) in _Salesforce Help_ for more information on MCP servers for Agentforce.

## MCP for Agentforce Metadata Components

The underlying MCP server definition comprises four packageable metadata types.

| Feature Name                  | Metadata Name               | Available In                | More Information                                                                                                                |
| ----------------------------- | --------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| External Credential           | ExternalCredential          | Managed 2GP and Managed 1GP | Contains the named principal and authentication parameters required for the MCP connection.                                     |
| External Service Registration | ExternalServiceRegistration | Managed 2GP and Managed 1GP | Defines the registration provider and schema type specifically as ModelContextProtocol.                                         |
| Named Credential              | NamedCredential             | Managed 2GP and Managed 1GP | Manages the callout endpoint details for your MCP server.                                                                       |
| Permission Set                | PermissionSet               | Managed 2GP and Managed 1GP | Grants your users access to the necessary External Credential Principal and Read access to the User External Credential object. |

When you create an MCP server registration through Agentforce Registry in Setup, the components follow the correct naming conventions and the dependencies between them are established.

**note:** These components aren’t packageable at this time.

- MCP tool actions, which are agent actions that reference server tools.
- Agentforce Gateway policies, which set governance rules, define usage limits, and control access to MCP tools and other APIs.

## Set Up Your Salesforce DX Project and Scratch Org

Depending on your use case, you can package the MCP server registration either as a component of an Agentforce extension package or as a standalone managed package.

To work with Agentforce as an MCP client, configure your Salesforce DX project and provision a scratch org with the Chatbot and Einstein1AIPlatform features enabled.

1.  Update your project configuration file (`sfdx-project.json`) to use API version 66.0 or greater and set your namespace.

2.  Update your scratch org definition file (`project-scratch-def.json`) to include the required Chatbot and Einstein1AIPlatform features.

    **note:** Scratch orgs are the primary means by which partners develop MCP server registration metadata.

    ```json
    {
      "orgName": "Appy Industries",
      "edition": "Partner Developer",
      "features": ["Chatbot", "Einstein1AIPlatform"],
      "settings": {
        "botSettings": {
          "enableBots": true
        }
      }
    }
    ```

## Create and Retrieve the MCP Server Registration

Register the MCP server in Agentforce Registry, and then retrieve the MCP server metadata.

1.  Create an MCP server registration by following the instructions in [Register a Third-Party MCP Server in Agentforce Registry](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_connect_register.htm&type=5) in _Salesforce Help_.

    **note:** To configure an MCP server using an authentication type other than OAuth 2.0 Client Credential Flow, enter your MCP server endpoint URL and select **No Auth** for the Authentication Method. If your MCP server supports unauthenticated `tool/list` requests, you can configure the required authentication method later. If your MCP server requires authenticated `tool/list` requests, follow the instructions in the Example Metadata for Establishing an MCP Server Registration section.

2.  After you register the MCP server, retrieve the MCP server metadata by running the `project retrieve start` Salesforce CLI command.

    ```nolang
    sf project retrieve start \
      --metadata "ExternalCredential:{MCP_SERVER_NAME}" \
      --metadata "ExternalServiceRegistration:{MCP_SERVER_NAME}" \
      --metadata "NamedCredential:{MCP_SERVER_NAME}" \
      --metadata "PermissionSet:{MCP_SERVER_NAME}_Perm_Set" \
      --target-org {ORG_ALIAS}
    ```

## Deploy and Activate the MCP Server

Deploy the MCP server metadata and assign the MCP permission set by using Salesforce CLI commands. Then, activate the MCP server in Setup.

1.  Deploy the MCP server metadata by running the `project deploy start` CLI command with the metadata that you retrieved.

    ```nolang
    sf project deploy start \
      --metadata "ExternalCredential:{MCP_SERVER_NAME}" \
      --metadata "ExternalServiceRegistration:{MCP_SERVER_NAME}" \
      --metadata "NamedCredential:{MCP_SERVER_NAME}" \
      --metadata "PermissionSet:{MCP_SERVER_NAME}_Perm_Set" \
      --target-org {ORG_ALIAS}
    ```

2.  Assign the MCP server permission set by running the `org assign permset` CLI command.

    ```nolang
    sf org assign permset --name {MCP_SERVER_NAME}_Perm_Set --target-org {ORG_ALIAS}
    ```

3.  Activate the MCP server through Setup.

    **note:** These steps are specific to the OAuth 2.0 Client Credentials Flow authorization type. Depending on your MCP server authentication method, your specific configuration can differ.

    1.  From Setup, in the Quick Find box, enter `Agentforce Registry`, and then select **MCP Servers**.

    2.  Click the name of the MCP server that you deployed. The Connection Status is **disconnected**.

    3.  Under Authentication Details, click the Named Credential listed for your MCP server.

    4.  On the Named Credential page, click the External Credential.

    5.  On the External Credential page, scroll down to the Principals section, which displays one principal with a parameter name of MCPAuthentication. Click the **Actions** drop-down menu, and then select **Edit**.

    6.  Enter the Client ID and Client Secret. Then, click **Save**.

    7.  Navigate back to the MCP Servers page in Setup. Select your MCP server and confirm that the Connection Status is now **Active**.

    8.  Click the **Tools** tab, and then click **Manage Tools**. Select the tools to activate in the org, and then save your changes.

    9.  From Setup, in the Quick Find box, enter `Agentforce Assets`, and then select **Agentforce Assets**.

    10. Click the **Actions** tab to view the newly created MCP tool actions, which are indicated by an orange icon (![An orange icon with two white arrows inside pointing left and right.](https://developer.salesforce.com/media/pkg2_dev/agent_mcp_tool_action_icon.png)).

## Example Metadata for Establishing an MCP Server Registration

As an alternative way to establish an MCP server registration in an org, you can manually generate metadata to include in your Salesforce DX project. We recommend manually generating metadata if you’re configuring an authorization type other than the OAuth 2.0 Client Credentials Flow authorization type and your MCP server requires authenticated `tool/list` requests.

In the metadata examples, replace these placeholder values with the values for your package or MCP server.

**note:** When you replace the placeholder values, make sure to also remove the brackets. For example, replace `{NAMESPACE}` with `astro__`.

- `NAMESPACE`: Package namespace, if applicable. Include double underscores after your namespace. For example: `astro__`
- `MCP_SERVER_NAME`: Name of your MCP service, which contains only alphanumeric characters. Make sure to enter the MCP service name in both the file names and within the files.
- `MCP_SERVER_URL`: Endpoint for your MCP server.

`externalCredentials/{MCP_SERVER_NAME}.externalCredential-meta.xml`

```xml
<?xml version="1.0" encoding="UTF-8"?>
<ExternalCredential xmlns="http://soap.sforce.com/2006/04/metadata">
    <authenticationProtocol>Custom</authenticationProtocol>
    <externalCredentialParameters>
        <parameterGroup>DefaultGroup</parameterGroup>
        <parameterName>Custom</parameterName>
        <parameterType>AuthProtocolVariant</parameterType>
        <parameterValue>NoAuthentication</parameterValue>
    </externalCredentialParameters>
    <externalCredentialParameters>
        <parameterGroup>MCPAuthentication</parameterGroup>
        <parameterName>MCPAuthentication</parameterName>
        <parameterType>NamedPrincipal</parameterType>
        <sequenceNumber>1</sequenceNumber>
    </externalCredentialParameters>
    <label>{MCP_SERVER_NAME}</label>
</ExternalCredential>
```

`externalServiceRegistrations/{MCP_SERVER_NAME}.externalServiceRegistration-meta.xml`

```xml
<?xml version="1.0" encoding="UTF-8"?>
<ExternalServiceRegistration xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>{MCP_SERVER_NAME}</label>
    <namedCredential>{NAMESPACE}{MCP_SERVER_NAME}</namedCredential>
    <namedCredentialReference>{MCP_SERVER_NAME}</namedCredentialReference>
    <registrationProviderType>ModelContextProtocol</registrationProviderType>
    <schema>{&quot;serverDescriptor&quot;:{&quot;protocolVersion&quot;:&quot;2025-06-18&quot;,&quot;serverInfo&quot;:{&quot;name&quot;:&quot;{MCP_SERVER_NAME}&quot;,&quot;version&quot;:&quot;1.0.0&quot;}},&quot;tools&quot;:[],&quot;resources&quot;:[]}</schema>
    <schemaType>ModelContextProtocol</schemaType>
    <serviceBinding>{&quot;protocolVersion&quot;:&quot;2025-06-18&quot;,&quot;serverInfo&quot;:{&quot;name&quot;:&quot;{MCP_SERVER_NAME}&quot;,&quot;version&quot;:&quot;1.0.0&quot;},&quot;instructions&quot;:null}</serviceBinding>
    <status>Incomplete</status>
    <systemVersion>8</systemVersion>
</ExternalServiceRegistration>
```

`namedCredentials/{MCP_SERVER_NAME}.namedCredential-meta.xml`

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<NamedCredential xmlns="http://soap.sforce.com/2006/04/metadata">
    <allowMergeFieldsInBody>true</allowMergeFieldsInBody>
    <allowMergeFieldsInHeader>true</allowMergeFieldsInHeader>
    <calloutStatus>Enabled</calloutStatus>
    <generateAuthorizationHeader>true</generateAuthorizationHeader>
    <label>{MCP_SERVER_NAME}</label>
    <namedCredentialParameters>
        <parameterName>Url</parameterName>
        <parameterType>Url</parameterType>
        <parameterValue>https://{MCP_SERVER_URL}</parameterValue>
    </namedCredentialParameters>
    <namedCredentialParameters>
        <externalCredential>{NAMESPACE}{MCP_SERVER_NAME}</externalCredential>
        <parameterName>ExternalCredential</parameterName>
        <parameterType>Authentication</parameterType>
    </namedCredentialParameters>
    <namedCredentialType>SecuredEndpoint</namedCredentialType>
</NamedCredential>
```

`permissionsets/{MCP_SERVER_NAME}_Perm_Set.permissionset-meta.xml`

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<PermissionSet xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>Perm set for MCP Server &apos;MCP_SERVER_NAME&apos;</description>
    <externalCredentialPrincipalAccesses>
        <enabled>true</enabled>
        <externalCredentialPrincipal>{NAMESPACE}{MCP_SERVER_NAME}-MCPAuthentication</externalCredentialPrincipal>
    </externalCredentialPrincipalAccesses>
    <hasActivationRequired>false</hasActivationRequired>
    <label>MCP_SERVER_NAME - Permission Set</label>
    <objectPermissions>
        <allowCreate>false</allowCreate>
        <allowDelete>false</allowDelete>
        <allowEdit>false</allowEdit>
        <allowRead>true</allowRead>
        <modifyAllRecords>false</modifyAllRecords>
        <object>UserExternalCredential</object>
        <viewAllFields>false</viewAllFields>
        <viewAllRecords>false</viewAllRecords>
    </objectPermissions>
</PermissionSet>
```
