---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a47d85f5ba3ceedfb08489848efdaa0a8aa9c4c396356e1167632c0277055e1
title: Manage Large Language Model (LLM) Access by Hiding Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_mm_show_hide_models.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_mm_show_hide_models.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c14e86cf6160d7ab67c0a3abc36e4a86b50fee2b956d0744781afecb8aa212ac
description: Hide an LLM configuration when you want users in Prompt Builder to change to a different model in their prompt templates. They can select a newer LLM version or a different LLM, possibly from a different provider. You can suspend access to a new LLM until you've completed testing. Optionally, you can later show a hidden LLM configuration to make it visible for selection.
products:
  - Data 360
release: "264"
---
# Manage Large Language Model (LLM) Access by Hiding Configurations

Hide an LLM configuration when you want users in Prompt Builder to change to a different model in their prompt templates. They can select a newer LLM version or a different LLM, possibly from a different provider. You can suspend access to a new LLM until you've completed testing. Optionally, you can later show a hidden LLM configuration to make it visible for selection.

1. In Model Library, click the LLM configuration you want to hide.
    
    The Model Visibility column shows whether a model is shown or hidden from selection in Prompt Builder.
2. Click the Configured Models tab.
3. For the LLM configuration you want to hide, choose **Hide Model** from the dropdown menu.
    
    ![For the LLM configuration you want to hide, choose Hide Models from the dropdown menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_mm_show_hide_models.png)
    
    The Model Visibility column shows the model configuration as **Hidden**. The text **(Not Available)** appears in front of the model configuration name.
4. To show a hidden model, choose **Hide Model** from the dropdown menu.

Prompt templates that currently use a hidden model will run the same as before. In Prompt Builder, the prompt template shows that the model is hidden. To change to a different model, the user selects an available model from the Models list. If they clone a prompt template with a hidden model, they must select another model before saving the cloned copy.