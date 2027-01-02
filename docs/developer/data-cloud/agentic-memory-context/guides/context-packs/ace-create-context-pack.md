---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34edd0968817ae6af45b4d445351925a2b4b048486de5d8d806224db8b24cf3a
title: Create a Context Pack
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/guides/context-packs/ace-create-context-pack.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-create-context-pack.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61781f2ac9b4f3ef14422cfe6270defe4d4494ba5fc39a229816febf4d383ed6
products:
  - Data 360
---
# Create a Context Pack

Give your agents the task-specific data they need by creating a context pack in Data 360. Upload a Markdown file that describes the purpose and data needs of the context pack, check that the data is available in your data space, and activate the context pack so that agents can use it.

| User Permissions Needed   |                                     |
| ------------------------- | ----------------------------------- |
| To create a context pack: | Data Cloud Architect permission set |

## Before You Begin

- Set up Salesforce Catalog, and configure Metadata Knowledge Graph and Semantic Enrichments. Data 360 uses the catalog to check a context pack's data needs, and you can't activate a context pack until that check finds at least one ready data need.

  

- Create a Markdown file for your context pack, or start from a [Salesforce-verified template](https://github.com/forcedotcom/ace-context-pack).
- In the purpose, name the audience that the context pack serves, such as employees or customers. Data 360 uses the purpose to decide whether the context pack uses User or Individual records, and only agents of the matching type can use it. See [Context Pack Audience](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-context-pack.md#context-pack-audience).



## Step 1: Create from a File

1. In the Agent Memory app, click **Context Packs**, and then click **New Context Pack**.

   > **Note:** When you click **New Context Pack**, Data 360 starts turning on the data catalog for your org if it isn't on yet, which can take a while. Until the catalog is on, you can't save the context pack as a draft or check its data catalog.

   

2. To start from a Salesforce-verified template, click **View Templates**, copy a template, and customize it.
3. Click **Upload Files**, and select your Markdown file. You can also drag the file into the upload area.
4. Click **Next**.

## Step 2: Edit Contents

An agent uses the purpose and data needs to understand when to use the context pack and what type of context it provides.

1. Review the purpose and data needs. To edit the content in Markdown, click **Markdown**. To return to the form, click **Form**.
2. To change a data need, click the edit icon next to it. To remove a data need, click the delete icon. To add a data need, click **Add Data Need**.
3. To add parameters, expand **Additional Details**, and then click **Add Parameter**.
4. Click **Next**.



## Step 3: Save Context Pack

1. Enter a name and an API name for the context pack.
2. Select a data space. The context pack gets its data from this data space, and only agents that use the same context data space can use the context pack.
3. Click **Save Draft**.



## Step 4: Match Needs to Data

Check that each data need is met by an asset in the data catalog of the pack's data space.

> **Note:** Checking the data catalog can take a few minutes. Stay on the page until the check finishes. The check can time out.



1. Click **Check for Matching Data**.
2. Review the data matching results. Each data need shows **Ready** or **Warning**. A data need with a warning shows the problem and how to fix it.
3. If a data need isn't specific enough to look up, click **Edit Description**, and describe the data that you want and what to filter on.
4. If a data need's data isn't set up, click **Set Up Data** to open the Data Streams list and set up the data.
5. Click **Next**. To skip this step and check the data later, click **Do This Later**.

> **Note:** You can't activate a context pack until at least one of its data needs is ready. If you activate a context pack that has data needs with warnings, agents get data only for the ready data needs.

## Step 5: Activate Context Pack

1. Review the name, data space, and validation summary of the context pack.
2. To make the context pack available to agents in its data space, click **Activate**. To save the context pack without activating it, click **Keep as Draft**.

> **Note:** After you activate a context pack, wait a few minutes before you send conversations that use it. Data 360 refreshes the metadata during this time, and Agent Memory drops any conversations that it receives before the refresh finishes.

## Considerations

- A context pack can have up to 20 data needs.
- Activating a context pack doesn't guarantee that it returns the records that you expect.
- An agent can use a context pack only after you associate the context pack with the agent. See [Associate a Context Pack with an Agent](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-associate-context-pack.md).

## See Also

- [Context Packs](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-context-pack.md)
- [Associate a Context Pack with an Agent](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/ace-associate-context-pack.md)
- [Agent Registration](https://developer.salesforce.com/docs/data/agentic-memory-context/set-up-agentic-memory/agentic-memory-agent-registration.md)
