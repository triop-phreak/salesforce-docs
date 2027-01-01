---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 371a780cf85f5e4038bc9395c5c507a424bf87974b37dbee44712a27f93de33c
title: Import Memories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_memory_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_memory_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bd91f31eee740374067a2543a5ddd3a3acaf2323f0201ea5890df81850a3f09
description: Import what third-party AI tools already know about you, such as your preferences, role, and projects, so that your agents can personalize their responses.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Import Memories

Import what third-party AI tools already know about you, such as your preferences, role, and projects, so that your agents can personalize their responses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

The Memory & Preferences panel is available only for Agentforce Employee agents in the Agentforce panel in Lightning Experience. If you chat with an agent anywhere else, see [Manage Your Agent's Memories Conversationally](https://help.salesforce.com/s/articleView?id=ai.agent_memory_manage_conversationally.htm&release=264.0.0&type=5 "Manage your memory preference and stored memories by talking to your agent, if you're chatting with it outside the Agentforce panel in Lightning Experience.").

1. Click the Agentforce icon to open the Agentforce panel.
    
    If you don't see it, ask your Salesforce admin to enable Agentforce.
2. From the Agentforce panel, click **Memory & Preferences**.
3. In **Stored Memories**, click the settings icon, and select **Import Memories**.
    
    ![Stored Memories settings dropdown menu with Import Memories highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_memory_import.png)
4. In **Select Agent**, select **All Agents** or the agent that you want to import memories to.
    
    ![Import Memories dialog with the Select Agent, Copy Prompt, and Paste Below areas.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_memory_import_upload.png)
5. (Optional) To import memories from a third-party AI tool, click **Copy Prompt**. Agentforce copies a prompt with instructions for the tool, not any memories.
6. (Optional) Go to the third-party AI tool, paste the prompt that you copied from Agentforce, and then submit it.
7. (Optional) Copy the response from the third-party AI tool. The response is the list of what the tool knows about you.
8. (Optional) To upload the response as a file instead of pasting it, paste the response into a text editor, and then save the file as a .txt or .md file on your computer.
9. Return to Agentforce, and then in **Paste Below**, paste your memories or upload a file.
    
    To paste memories, paste the response that you copied from the third-party AI tool into **Paste Below**.
    
    To upload a file, click **Upload Files**, and then select your .txt or .md file. You can also drag the file to the upload area.
    
    Start each memory with a single hyphen (`-`). For example, `- User prefers reusable prompt libraries for agent orchestration.` Agentforce adds any line without a leading hyphen to the previous memory.
    
    Paste or upload, not both. Uploading a file replaces any memories that you pasted, and pasting memories replaces any file that you uploaded. To import both, import the file and the pasted memories separately.
10. Click **Import**.

Agentforce adds the memories to the agent that you selected, and they appear in the Stored Memories list.

If an import fails, you might see one of these errors.

 
| Error | What to Do |
| --- | --- |
| The file contains no memories. | Add at least one memory that starts with a hyphen (`-`). |
| Each memory must start with a leading hyphen (`-`). | Start each memory with a hyphen (`-`). |
| We can't create memories. | Try the import again. |
| The uploaded file isn't .txt or .md | Upload a .txt or .md file. |
| The pasted text reached the 66,800-character limit and may be cut off. Remove some memories and paste again. | Remove some memories from the text, and then paste it again. |
| Each memory can have up to 1333 characters. Shorten the longer memories and try again | Shorten the longer memories, and then try again. |
| We didn’t find any memories in the pasted text. Each memory must be on its own line, starting with a hyphen (`-`). | Put each memory on its own line, and start each line with a hyphen (`-`). |