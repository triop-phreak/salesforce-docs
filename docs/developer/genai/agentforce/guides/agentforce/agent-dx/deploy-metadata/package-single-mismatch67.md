---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd24d5a8bd55f74cb442fdbc2da537a3d4c580e954921d9e75a8666b702eb610
title: Manifest for Different Bot/AiAuthoringBundle Versions (v67 and Earlier)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-dx/deploy-metadata/package-single-mismatch67.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/package-single-mismatch67.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06a8d93acd580fd31e14de1adcf544e89ad77b5c070be9d621182958799e9c01
products:
  - Agentforce
---
# Manifest for Different Bot/AiAuthoringBundle Versions (v67 and Earlier)

This example `package.xml` manifest file defines the metadata to retrieve version 9 of the TestAgentFromSource agent, which corresponds to version 7 of GenAiPlannerBundle and BotVersion. The file also defines the agent's flows, prompt templates, and Apex classes.

**note:** Before deploying a single agent version into an org, you must first deploy the full agent. See [Manifest Defining All Agents (v67 and Earlier)](https://developer.salesforce.com/docs/ai/agentforce/guide/package-allagents67.md).

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
 <!-- Use BotVersion instead of Bot to get a specific version of an agent -->
    <types>
        <members>TestAgentFromSource.v7</members>
        <name>BotVersion</name>
    </types>
    <types>
        <members>TestAgentFromSource_v7</members>
        <name>GenAiPlannerBundle</name>
    </types>
    <types>
        <members>TestAgentFromSource_9</members>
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
