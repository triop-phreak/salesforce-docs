---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69c9f85f16fc97a333c824c319c238cb4be19c30add7d49e62d9185de9fb72df
title: Configure Item Data Graph for Email Content Recommenders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_item_dg_for_email_content_recommenders.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_item_dg_for_email_content_recommenders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa81862fdb72441f3d64c840ac7e121a579e2d8e54d1c29a687843fb638b61c8
description: To use the Maximize Email Clicks or Maximize Revenue with Email Content recommender, create an item data graph with Electronic Media as the primary data model object.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure Item Data Graph for Email Content Recommenders

To use the Maximize Email Clicks or Maximize Revenue with Email Content recommender, create an item data graph with Electronic Media as the primary data model object.

To create an item data graph, use the instructions in [Create a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph.htm&language=en_US).

1. Stream content into the Electronic Media data model object.
    
    Content from Marketing Cloud Content Management automatically flows into Electronic Media through Marketing Cloud data kits and Data Transform jobs. You can also stream content into Electronic Media from your own sources.
2. Create the item data graph and select **Electronic Media** as the primary data model object.
    
    You can add related data model objects under Electronic Media. Electronic Media must remain the primary data model object.
3. Select the Electronic Media fields that you want to return in email content and use for recommendation filters.
    
    The recommender doesn't require a specific Electronic Media field set. Only selected Electronic Media fields are available for email content. For example, select Media URL (`MediaURL`) to render an image in an email.
4. To review the structure of the JSON blob, click **Preview**.
5. Click **Save and Build**.