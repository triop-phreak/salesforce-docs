---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea9b710710b154a2b20026fd1f639386981fe49fc51f5c146fc9c8bbaa713ed2
title: Step 4 - Create the Screen Flow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-ae/automate-resume-processing/guides/aes-create-screen-flow.md
canonical_url: https://developer.salesforce.com/docs/ai/automate-resume-processing/guide/aes-create-screen-flow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d59c022c124e4f739336d6cdfd93ddcbfd802c13c93edf3fc52e7943bd36290
products:
  - Agentforce
---
# Step 4 - Create the Screen Flow

Here is where everything comes together. In this step, you create a screen flow that orchestrates the entire Document AI process to extract data from resumes.

After you build and activate the flow, it:

- Retrieves the current Contact record.
- Gets the latest document attached to the Contact.
- Extracts the document name.
- Calls Document AI to process the document.
- Parses the JSON output.
- Displays extracted data on a screen for user review and editing.
- Updates the Contact record with the extracted (and potentially edited) information.

## Create a New Flow

1. On the **App Launcher**, find and select **Flows**.
2. Click **New** to create a new flow.
3. Under **Categories** select **Screen Automations**, and under **Types** select **Screen Flow**.

The Flow Builder opens. Continue to add elements to set the actions the flow will execute. See [Step 5 - Create Flow Elements](https://developer.salesforce.com/docs/ai/automate-resume-processing/guide/aes-create-flow-elements.md).

## Next Step

- [Step 5 - Create Flow Elements](https://developer.salesforce.com/docs/ai/automate-resume-processing/guide/aes-create-flow-elements.md): Add actions for the flow to execute.
