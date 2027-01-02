---
product: Agent Fabric
keywords: onboard external agent, third-party agent, register agent, agent registry, agent governance, governance strategy, scanner, a2a bridge, agent card, omni gateway, amazon bedrock agentcore, agent fabric
---

# Bring an Externally Hosted Agent Under Governance in Agent Fabric

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Onboard an external agent, such as an agent on Amazon Bedrock AgentCore, Salesforce Agentforce, or
Microsoft Copilot Studio, by adding the agent to the Agent Fabric registry. Then make the agent
Agent2Agent (A2A) compliant, and check the agent against your governance standards. In Agent Fabric,
you govern an external agent the same way as any other agent, because the registry, governance
strategies, and monitoring cover agents from any supported platform.

The registry is the Agent Fabric inventory of agents, MCP servers, APIs, model proxies, data assets,
and gateways. The registry appears as **Portfolio** in the user interface.

## Why Externally Hosted Agents Need a Governed Path

Agents appear on platforms faster than you can review them, which creates these challenges:

- Unknown agents: You can’t govern or audit an agent that you don’t know about.

- Inconsistent checks: Each platform has its own review process, so agents reach production with
  different levels of scrutiny.

- Incompatible agent protocols: Agents on different platforms use different protocols, so they can’t
  easily discover or work with each other.

- No central control: When an agent behaves in an unexpected way, you have no single place to govern
  or contain the agent.

Agent Fabric gives every externally hosted agent the same path into your organization. The agent
stays on its host platform. You add discovery, standards, and control around the agent, and an A2A
bridge lets agents on other protocols work alongside native A2A agents.

## How Onboarding an External Agent Works in Agent Fabric

An externally hosted agent moves through four steps before you trust the agent in production:

1.  **Add the agent to the registry.** Run a scanner against the host platform, or register the
    agent manually from its agent card.

2.  **Make the agent A2A-compliant (optional).** If the agent doesn’t use the A2A protocol, create
    an A2A bridge in front of the agent. If the agent uses the A2A protocol, skip this step.

3.  **Create a governance strategy for the agent.** Scope the strategy to agents, and either
    validate agents against your rules or enforce policies at runtime.

4.  **Review conformance and monitor the agent.** Check the conformance results, track the agent’s
    connections, and block the agent’s access to your model proxies if the agent behaves
    unexpectedly.

The examples use Amazon Bedrock AgentCore, Salesforce Agentforce, and agents registered from an
agent card. The same journey applies to agents on other supported platforms, such as Microsoft
Copilot Studio and Google Vertex AI.

## Who This Is For

Bringing an externally hosted agent under governance is ideal for:

- Platform and architecture teams that set standards for how agents are built and deployed

- Security and compliance teams that must audit every agent in production

- Organizations whose agent teams use more than one platform

- Business process outsourcers that manage agents on behalf of several clients

## Example Onboarding Scenarios in Agent Fabric

Different organizations bring externally hosted agents under governance to solve specific control
problems.

### Scenario 1: Amazon Bedrock AgentCore Agent

**Challenge:** A business unit deploys a customer-support agent on Amazon Bedrock AgentCore Runtime
with the A2A protocol. Your security team requires registration of every production agent and
conformance to your governance standards. Today, the only record of the agent is the business unit’s
own documentation.

Here’s how you do it:

1.  Create an Amazon Bedrock AgentCore Runtime scanner.

    The scanner discovers the agent and registers the agent in the **Agents** catalog. Because the
    agent uses the A2A protocol, the agent is ready for governance after registration.

2.  Create a governance strategy, and set its scope to the **Agents** service type so the strategy
    checks your agents.

3.  Review the agent’s conformance results on the **Conformance** tab of its details page.

4.  Monitor the agent from the **Monitoring** tab of its details page.

**Result:** The support agent is visible in the registry, is checked against your standards, and is
governed from the same place as agents on every other platform. The business unit keeps hosting the
agent on AWS.

### Scenario 2: Salesforce Agentforce Agent with an A2A Bridge

**Challenge:** A sales team builds an agent on Salesforce Agentforce. You want Agent Fabric to
discover, govern, and orchestrate the agent alongside native A2A agents.

Here’s how you do it:

1.  Create a Salesforce Agentforce scanner. The scanner discovers the agent and registers the agent
    in the **Agents** catalog.

2.  Create an A2A bridge for the agent. The bridge runs on Omni Gateway and presents an
    A2A-compliant facade in front of the agent, with no changes to the agent.

3.  Create a governance strategy, and set its scope to the **Agents** service type so the strategy
    checks your agents.

4.  Review the agent’s conformance results on the **Conformance** tab of its details page.

**Result:** Agent Fabric discovers, governs, and orchestrates the Agentforce agent alongside native
A2A agents, with no changes to the agent in Salesforce.

### Scenario 3: Agent Registered from an Agent Card

**Challenge:** A partner team builds an agent on a platform that Agent Fabric has no scanner for.
The team gives you the agent’s agent card.

Here’s how you do it:

1.  Register the agent manually by uploading the agent card. The agent appears in the **Agents**
    catalog.

2.  If the agent doesn’t use the A2A protocol and its platform has no ready-made bridge, build a
    custom bridge policy with the Policy Development Kit (PDK), or use A2A Connector.

3.  Create a governance strategy, and set its scope to the **Agents** service type. A strategy
    applies to every service that matches its scope, so the strategy covers the agent.

4.  Review the agent’s conformance results on the **Conformance** tab of its details page.

**Result:** The partner’s agent receives the same governance checks as agents that you discover with
a scanner. The partner team keeps hosting the agent on its platform.

## Implementation Steps

Follow these steps to bring an externally hosted agent under governance in Agent Fabric.

### Step 1: Add the Agent to the Registry

Add an externally hosted agent to the registry by running a scanner or by registering the agent
manually. Choose the path based on how much you know about the agent.

- Create a scanner for the host platform when you want Agent Fabric to find agents in a platform
  account and keep the registry current.

  A scanner discovers agents on a schedule or on demand, so agents that teams deploy later appear
  without manual registration. For example, an Amazon Bedrock scanner needs AWS credentials and the
  read permissions listed in [Scanner Prerequisites by Provider](scanners-prerequisites-reference).
  To create a scanner, see [Enable Automated Service Discovery](scanners-add-from-providers).

- Register the agent manually when you already have the agent’s agent card or the host platform has
  no supported scanner. You upload the agent card, and you control exactly what the registry
  contains. To register an agent, see
  [Register Services Manually](services-register-manually#agents).

Use a scanner to discover agents across a platform account. Use manual registration to onboard one
known agent.

After registration, the agent appears in the **Agents** catalog in **Portfolio**. To review what
Agent Fabric knows about the agent, see
[View Service Details in the Portfolio](services-view-details).

### Step 2: Make the Agent A2A-Compliant

Agent Fabric orchestrates agents with the A2A protocol, so first check which protocol your agent
uses. The result decides whether you create a bridge.

- If the agent uses the A2A protocol, register the agent directly and go to [step 3](#step-3). For
  example, an Amazon Bedrock AgentCore agent deployed with the A2A protocol is already
  A2A-compliant.

- If the agent doesn’t use the A2A protocol, create an A2A bridge. The bridge runs on Omni Gateway
  and presents an A2A-compliant facade in front of the agent, with no changes to the agent. For
  example, a bridge is available for Salesforce Agentforce and Microsoft Copilot Studio agents.

For other platforms, see the supported platforms table in
[Make an Agent A2A-Compliant](services-create-a2a-bridge#supported-platforms).

### Step 3: Create a Governance Strategy for the Agent

Use a governance strategy to evaluate or govern externally hosted agents against your organization’s
rules. The steps here create a control, which validates agents against rules and reports compliance.
To enforce runtime policy requirements instead, select **Apply Policy** in **Strategy Type**, which
starts a different workflow.

1.  In **Governance** > **Governance Strategies**, select **Add Strategy**.

2.  In **Strategy Type**, select **Create Control**.

3.  In **Scope**, clear every **Service Type** except **Agent**. All service types are selected by
    default. To narrow the scope, filter by tags, categories, or instance environment, such as
    **Production**.

    1.  Select **Preview Governed Scope** to confirm that the strategy matches the agents that you
        expect.

4.  In **What to Apply**, select the rulesets or individual rules to validate agents against. Filter
    the list by domain or source, or search by name. For example, the **Agent Network Access
    Control** ruleset checks access controls for agents.

5.  In **Notifications**, turn on **Enable notifications** to notify recipients when an agent
    becomes non-conformant with the control. Notifications are off by default.

6.  In **Name & Description**, name the strategy, and then click **Next**.

7.  On the **Review** page, review your selections, and then click **Create and Activate Strategy**.

A strategy applies to every service that matches its scope, so the strategy also covers agents that
you onboard later.

For the full workflow, see [Create Governance Strategies](governance-create-strategy).

### Step 4: Review Conformance and Monitor the Agent

After you activate the strategy, review how the agent measures up, and then keep watching the agent
in use. Agent Fabric provides these tools:

- Review the agent’s conformance results and monitoring from its details page. See
  [Work with Governance Strategies](governance-work-with-strategies) and
  [Monitor Services in Your Portfolio](services-monitor).

- See how the agent connects to other agents, MCP servers, and large language models (LLMs), and
  identify which agents lack Omni Gateway policy coverage. See
  [Visualize Agent Networks](agent-viz-overview).

- For an agent that calls models through a model proxy, detect risky behavior and block the agent’s
  access to the model proxy. See [Detect and Contain Rogue Agents](rogue-agents-detect-and-contain).

## Related Documentation

- [Agent Fabric Use Cases](use-cases)

- [Enable Automated Service Discovery](scanners-add-from-providers)

- [Register Services Manually](services-register-manually)

- [Make an Agent A2A-Compliant](services-create-a2a-bridge)

- [Work with Governance Strategies](governance-work-with-strategies)

- [Detect and Contain Rogue Agents](rogue-agents-detect-and-contain)
