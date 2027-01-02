---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cad4e5f0ba31d3feea2df7de0ddb2822e21bb3583ed431ada1ae4370f35f3197
title: Importing Agentforce Agents
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/exchange/importing-agentforce-agents.md
canonical_url: https://docs.mulesoft.com/exchange/importing-agentforce-agents
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3a9289f1eede6c0c94da3bdcf1a57bf7e05c1cab64a340ce4a8a320125e1348f
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
---
product: Exchange
---

# Importing Agentforce Agents

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

> [!NOTE] Importing Agentforce agents from **Settings** is no longer supported. To import Agentforce
> agents, create an Agentforce scanner. For more information, see
> [Adding a Scanner for Salesforce Agentforce Agents](https://docs.mulesoft.com/exchange/adding-agentforce-scanner).

Organizations can import their Agentforce agents into Exchange to include them in business groups.

Importing from the same Salesforce organization into a different business group can create duplicate
assets in Exchange.

Imported Agentforce agents appear in **Agents & Tools**.

## Before You Begin

Before importing Agentforce agents, complete these requirements:

- [Enable the connection to a Salesforce organization](https://docs.mulesoft.com/access-management/managing-connected-salesforce-orgs#enable-disable-connection)
  that has an established tenant relationship with your Anypoint Platform organization.

- [Enable Einstein in Anypoint Platform](https://docs.mulesoft.com/access-management/enabling-generative-ai)

  Accept the terms and conditions and set a default organization for Einstein.

## Import Agentforce Agents

1.  Select **Settings** from the sidebar and then select the **Asset Import** tab.

2.  Click **Import Agents** and then click **Confirm**.

    Agents are imported in the current business group.

3.  Close the dialog and refresh the page after a few minutes.

4.  Verify that the Agentforce agents are listed in the Exchange catalog on the **Agents & Tools**
    page.

## See Also

- [Adding a Scanner for Salesforce Agentforce Agents](https://docs.mulesoft.com/exchange/adding-agentforce-scanner)
