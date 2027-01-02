---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2aa6c069b01e24e373bcc72c87ac7b01b70dbc85675ae07b9bd87c400961523e
title: Manifest Defining a Single Agent Version (v67 and Earlier)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-dx/deploy-metadata/package-singleagent67.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/package-singleagent67.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61bbfee8ec6f9cef9eb62e1d9ab2045b9fd6fa8e73acfa4e5ba3c6709caa98a0
products:
  - Agentforce
---
# Manifest Defining a Single Agent Version (v67 and Earlier)

This example `package.xml` manifest file defines the metadata for version two of the agent NGA_Service_Agent. The file also defines the agent's flows, prompt templates, and Apex classes.

**note:** Before deploying a single agent version into an org, you must have deployed the full agent to the org. Deploying the agent before deploying an agent version ensures all required metadata and artifacts are created in the target org.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
 <!-- Use BotVersion instead of Bot to get a specific version of an agent -->
    <types>
        <members>NGA_Service_Agent.v2</members>
        <name>BotVersion</name>
    </types>
    <types>
        <members>NGA_Service_Agent_v2</members>
        <name>GenAiPlannerBundle</name>
    </types>
    <types>
        <members>NGA_Service_Agent_2</members>
        <name>AiAuthoringBundle</name>
    </types>

    <types>
        <members>*</members>
        <name>GenAiPlugin</name>
    </types>
    <types>
        <members>*</members>
        <name>GenAiFunction</name>
    </types>

    <types>
        <members>CaseEmail</members>
        <name>ApexClass</name>
    </types>

    <types>
        <members>Field_Generation_Flow</members>
        <members>Sales_Email_Flow</members>
        <name>Flow</name>
    </types>
    <!-- The version of metadata to extract -->
    <version>66.0</version>
</Package>
```
