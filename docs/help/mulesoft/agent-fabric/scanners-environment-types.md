---
product: Agent Fabric
keywords: environment type, source environment, env type, scanner, Microsoft Copilot Studio, ServiceNow, unmanaged instances
---

# View Environment Types for Scanned Agents

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

When a scanner imports an agent, it records the environment where the agent runs. Use the
environment name and type to tell Development, Sandbox, and Production agents apart, and to filter
agents by environment type.

Source environments are available only for agents discovered by the Microsoft Copilot Studio and
ServiceNow AI Agents scanners.

## Environment Types

Every environment has exactly one of these types:

<table><colgroup><col> <col></colgroup><thead><tr><th>Environment Type</th><th>Description</th></tr></thead><tbody><tr><td><p>Development</p></td><td><p>Development environments.</p></td></tr><tr><td><p>Sandbox</p></td><td><p>Test and pre-production environments.</p></td></tr><tr><td><p>Production</p></td><td><p>Production environments.</p></td></tr><tr><td><p>Unknown</p></td><td><p>The scanner found an environment name, but cannot determine the type.</p></td></tr></tbody></table>

Each provider determines the type differently:

- Microsoft Copilot Studio: The scanner assigns the type from the Power Platform environment type.

- ServiceNow AI Agents: An administrator declares the environment name and type when configuring the
  scanner. The scanner doesn’t detect them.

## Set Up Microsoft Copilot Studio Environments

The scanner reads environment names and types from Power Platform. To enable this, a Power Platform
administrator registers the app registration that the scanner uses as a Power Platform management
application. The administrator completes this step once for each tenant. For details, see
[Creating a service principal application using PowerShell](https://learn.microsoft.com/en-us/power-platform/admin/powershell-create-service-principal).

If the app isn’t registered, the scan still completes, but each environment shows the type
**Unknown** and its ID as the name.

To scan the agents in an environment, the app also needs an Application User and a security role in
that environment. Add the app as an Application User in that environment and assign it the **Copilot
Studio Scanner Role** security role. For all Copilot Studio requirements, see
[Scanner Prerequisites by Provider](scanners-prerequisites-reference).

> [!NOTE] To scan the tenant Default environment, you need administrator access to that environment.

### Environment Type Mapping

The scanner maps the Power Platform environment type to an environment type as shown in this table:

<table><colgroup><col> <col></colgroup><thead><tr><th>Power Platform Environment Type</th><th>Environment Type</th></tr></thead><tbody><tr><td><p>Developer</p></td><td><p>Development</p></td></tr><tr><td><p>Default</p></td><td><p>Development</p></td></tr><tr><td><p>Trial</p></td><td><p>Sandbox</p></td></tr><tr><td><p>Sandbox</p></td><td><p>Sandbox</p></td></tr><tr><td><p>Production</p></td><td><p>Production</p></td></tr><tr><td><p>Any other type or unclassified environment</p></td><td><p>Unknown</p></td></tr></tbody></table>

## Set Up ServiceNow Environments

The ServiceNow AI Agents scanner doesn’t detect the environment of an instance. Instead, you declare
the environment name and type on the scanner connection.

1.  In the ServiceNow scanner connection, in **Environment Name**, enter a name for the environment.

2.  In **Environment Type**, click the type of the environment.

3.  Save the scanner.

Both fields are optional, but provide both or neither. If you leave them empty, the agents from that
instance show no environment. The fields appear only when the feature is enabled for your
organization.

The environment applies to the ServiceNow instance URL, so scanners that use the same instance URL
show the same environment. To remove the environment, clear both fields and save the scanner.

## View the Source Environment and Environment Type of an Agent

The **Unmanaged Instances** table shows these columns:

<table><colgroup><col> <col></colgroup><thead><tr><th>Column</th><th>Description</th></tr></thead><tbody><tr><td><p><strong>Source Environment</strong></p></td><td><p>Name of the environment where the agent runs.</p></td></tr><tr><td><p><strong>Env Type</strong></p></td><td><p>Development, Sandbox, Production, or Unknown.</p></td></tr></tbody></table>

To view the **Source Environment** and **Env Type** of an agent:

1.  From the sidebar, click **Agents**.

2.  Click an agent and then click **Instances**.

3.  To see why an environment has its type, hover over the environment name.

The tooltip shows the value that the scanner read from the provider, for example,
`Environment SKU: Developer` for Microsoft Copilot Studio. For ServiceNow, the tooltip shows that an
administrator set the environment on the scanner configuration. If the scanner reported no value,
the tooltip shows `No environment type reported`.

> [!NOTE] Managed instances show the Anypoint environment where the instance was created, not the
> environment where the agent runs. The two can be different.

## Filter by Environment Type

- To show only the unmanaged instances of a type, on the **Instances** tab, click the
  **Environment** filter and click one or more types in the **Unmanaged** section.

- To show only the agents of a type, on the **Agents** page, open the filters and click one or more
  values in **Environment Type**. An agent matches if at least one of its instances has a selected
  type. When you select several types, the results include agents that match any of them.

To find agents by environment name, enter the name in the search box. The search matches the
environment names of both managed and unmanaged instances. The search doesn’t match environment
types. Use the **Environment Type** filter instead.

## Considerations

- Changes in the provider appear after the next scan. When you rename a Power Platform environment
  or change its type, all agents in that environment show the new values after the scanner runs
  again.

- Agents imported before this feature was available show environment information after the next
  scan.

- Agents with the same name in different environments appear as separate instances, each with its
  own environment.

- When you delete the last agent of an environment, the environment no longer appears in the
  filters. If you publish an agent in that environment again, the environment appears with the same
  name and type.

## Troubleshoot Environment Types

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>Resolution</th></tr></thead><tbody><tr><td><p>The environment type is <strong>Unknown</strong>, and the name is an ID, such as <code>Default-&lt;tenant-id&gt;</code>.</p></td><td><p>Register the scanner app as a Power Platform management application, and then run the scanner again.</p></td></tr><tr><td><p>The scan fails with a <code>403</code> error and the message <code>The user is not a member of the organization</code>.</p></td><td><p>Add the app as an Application User in that environment, and then run the scanner again.</p></td></tr><tr><td><p>ServiceNow agents show no environment.</p></td><td><p>Enter both <strong>Environment Name</strong> and <strong>Environment Type</strong> on the scanner connection, and then run the scanner again.</p></td></tr></tbody></table>

## See Also

- [Enable Automated Service Discovery](scanners-add-from-providers)

- [Scanner Prerequisites by Provider](scanners-prerequisites-reference)

- [View Scanner History and Settings](scanners-view-details)
