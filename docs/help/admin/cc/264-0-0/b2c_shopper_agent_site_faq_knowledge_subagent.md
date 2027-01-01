---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b4fd03bd8d52a87b77f2ab1609c75806a419660751b1406c87d428801561a14
title: Set Up the Site FAQ Subagent for Knowledge Articles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_shopper_agent_site_faq_knowledge_subagent.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_site_faq_knowledge_subagent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 199c238c29496a5b93c1627a25279fc5f616570f625649a609a21fd0e739ec67
description: To use Knowledge articles that cover store policies, use the Site FAQ subagent. Otherwise, use the B2C Commerce Retriever FAQ Subagent.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set Up the Site FAQ Subagent for Knowledge Articles

To use Knowledge articles that cover store policies, use the Site FAQ subagent. Otherwise, use the B2C Commerce Retriever FAQ Subagent.

Prerequisites for using the Site FAQ subagent.

- Data Cloud is available for your org, and Einstein Generative AI is turned on. See [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).
- Agentforce is turned on. See [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US&type=5).
- Shopper Agent for B2C Commerce is set up. See [Shopper Agent for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_agent_guided_shopping.htm&type=5&language=en_US).

1. [Create a Knowledge Base with Salesforce Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_whatis.htm&type=5&language=en_US), and establish a connection between Agentforce and Salesforce Knowledge for use as a data source.
2. [Set up an Agentforce data library](https://help.salesforce.com/s/articleView?id=ai.data_library_setup.htm&type=5&language=en_US), and add knowledge articles to it. See [Use Salesforce Knowledge](https://help.salesforce.com/s/articleView?id=ai.data_library_select_fields.htm&type=5&language=en_US).
3. Copy the Site FAQ API Name.
4. From App Launcher, open Agentforce Studio, and select the agent you want to modify.
5. In Agentforce Builder, select the agent’s version.
    1. If the agent is in a draft state and you haven’t committed, use the current version.
    2. If the agent is committed and active, select **New Version**, iterate on that agent, and then activate it.
6. Next to Subagents, click the plus sign (+), and add the Site FAQ subagent.
7. Select the Site FAQ subagent, and switch to Agent Script view.
8. Find the `libraryApiNamesCSV` property, and paste the library API Name you copied. For example, if you create a data library named Site\_FAQ\_Files, enter that value as the library API Name.
    
    If you have multiple data libraries, enter the API name of each library, separated by a comma.
    
    ![Library variable for the Site FAQ data library](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_commerce_sitefaq_subagent.png)
9. Save your changes.
10. Test the Site FAQ subagent.
    1. In Agentforce Builder, go back to canvas mode, and click **Preview**.
    2. Enter a question, such as “What are the shipping policies?”, and check the Shopper Agent’s answers. If the agent doesn’t respond, the system shows an error message. If the agent is working, but it can’t find an answer, try editing the subagent’s reasoning instructions in Agentforce Builder so it knows where to find information.

#### See Also

- [Set Up the B2C Commerce Retriever FAQ Subagent](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_retriever_faq_subagent.htm&language=en_US)