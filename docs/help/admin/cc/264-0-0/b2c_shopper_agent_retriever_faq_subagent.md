---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bbd5196f7b385406df1062bf43c4d0d9eb5639cb5904cf3e643d707b34dd853
title: Set Up the B2C Commerce Retriever FAQ Subagent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_shopper_agent_retriever_faq_subagent.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_retriever_faq_subagent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 599b059c37f679e57188d42b135b4875c031711b5b2a7bb409d6a6dd7745dbd4
description: If you store information in text documents, such as PDFs, HTML, or text files, the B2C Shopper Agent answers questions by using the B2C Commerce Retriever FAQ Subagent. The Retriever doesn’t support Microsoft Word and Google Doc files, but you can export those documents as PDFs.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set Up the B2C Commerce Retriever FAQ Subagent

If you store information in text documents, such as PDFs, HTML, or text files, the B2C Shopper Agent answers questions by using the B2C Commerce Retriever FAQ Subagent. The Retriever doesn’t support Microsoft Word and Google Doc files, but you can export those documents as PDFs.

Prerequisites for using the B2C Commerce Retriever FAQ subagent.

- Data Cloud is available for your org, and Einstein Generative AI is turned on. See [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).
- Agentforce is turned on. See [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US&type=5).
- Shopper Agent for B2C Commerce is set up. See [Shopper Agent for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_agent_guided_shopping.htm&type=5&language=en_US).

1. From the main Setup page, in the Quick Find box, enter and select **Agentforce Data Library**.
2. Create a data library, and upload your files. See [Setting Up Data Libraries](https://help.salesforce.com/s/articleView?id=ai.data_library_setup.htm&type=5&language=en_US).
    
    When the library is ready, a Retriever link becomes active.
    
    ![Active retriever link when the data library is ready.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_retriever_faq_link.png)
3. Select the Retriever link, and from the Retriever Details page, copy the retriever API Name.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note Don’t use the Agentforce Data Library API name.
4. From App Launcher, open Agentforce Studio, and select the agent that you want to modify.
5. In Agentforce Builder, select the agent’s version.
    1. If the agent is in a draft state and you haven’t committed, use the current version.
    2. If the agent is committed and active, select **New Version**, iterate on that agent, and then activate it.
6. Next to Subagents, click the plus sign (+), and add the B2C Commerce Retriever FAQ subagent.
7. Select the FAQ subagent, and switch to Agent Script view.
8. Find the `libraryApiNamesCsv` property, and paste the retriever API Name that you copied. For example, if your data library name is FAQ\_Files, the API Name might be File\_FAQ\_Files\_1cx\_daGa111234.
    
    If you have multiple data libraries, enter the API name of each retriever, separated by a comma.
    
    ![Library variable for the B2C Commerce Retriever FAQ](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_retriever_subagent_library_name.png)
9. Save your changes.
10. Test the Retriever FAQ subagent.
    1. In Agentforce Builder, switch to canvas mode, and click **Preview**.
    2. Enter a question, such as “What is the return policy?”, and check the Shopper Agent’s answers. If the agent doesn’t respond, the system shows an error message. If the agent is working but it can’t find an answer, try editing the subagent’s reasoning instructions in Agentforce Builder so that it knows where to find information.

#### See Also

- [FAQ Subagents for the B2C Shopper Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_faq_subagents.htm&language=en_US)