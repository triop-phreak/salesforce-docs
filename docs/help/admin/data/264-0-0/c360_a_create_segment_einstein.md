---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c149ae1a406dd09bd0cc93349afc918e38c7ac2b3b60818f8176a1974fbd7fd8
title: Einstein Segments in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_segment_einstein.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_segment_einstein.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5538d9f8155d03adb87d4e86913ffb1a5415824c0ebaaf77055cf8e1603d3f4a
description: Create segments with Einstein Segment Creation generative AI. Enter a high-level description of your segment and receive a suggested segment and all its attributes. Easily draft another segment by changing the description, or edit the segment’s attributes to make adjustments. After you’re satisfied with your segment, publish and activate it.
products:
  - Data 360
release: "264"
---
# Einstein Segments in Data 360

Create segments with Einstein Segment Creation generative AI. Enter a high-level description of your segment and receive a suggested segment and all its attributes. Easily draft another segment by changing the description, or edit the segment’s attributes to make adjustments. After you’re satisfied with your segment, publish and activate it.

## Einstein Segments and Your Data

When you generate a segment, Salesforce doesn’t send Personally Identifiable Information (PII) data, including data from the Unified Individual DMO, to third-party sources. Your customer data isn’t shared with others or used to enrich other customer data. For more information, see [Data Masking](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&type=5&language=en_US).

Salesforce sends sample data for each field so that generative AI can understand the context and create a grounded model. For example, if a Hobby field exists in your data, the grounded model can recognize that hiking, canoeing, and running are related to hobbies. Generative AI can then suggest meaningful segment definitions that relate to your actual audience data when you enter a description, such as customers who enjoy outdoor sports.

## Trust and Einstein Segments

Unethical or biased language isn’t allowed when creating an Einstein segment. If a description includes unethical or biased language, an error message appears telling you to change your description.

To help reduce the possibility of creating bias in segments created by generative AI, all demographic attributes that can create bias are deselected by default. If you encounter something unethical, contact your Salesforce representative.

- **[Set Up Your Data for Einstein Segments in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_segment_einstein_setup.htm&release=264.0.0&type=5)**  
    To get proper results when creating an Einstein segment, make sure that your data is prepared correctly.
- **[Enable Einstein Segments in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_segment_einstein_enable.htm&release=264.0.0&type=5)**  
    Before you can create Einstein segments, enable generative AI and then turn on Einstein segments.
- **[Create an Einstein Segment in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_segment_einstein_create.htm&release=264.0.0&type=5)**  
    Describe your segment to get suggested related attributes that are based on the data found in your org. To avoid bias and inaccuracies, all demographic attributes are removed. Attributes that produce fewer than 10 results for the segment population are also removed to improve the segment's accuracy.
- **[How to Write a Good Prompt for Einstein Segments in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_segment_einstein_prompts.htm&release=264.0.0&type=5)**  
    When creating a segment, use certain formats and language to get the best results possible. Provide descriptive names for data model objects (DMOs) and attributes to ensure that generative AI can understand them. OpenAI was trained on data that leans toward the United States, which influences Einstein’s responses. If you require a specific country, enter the name of the country in the prompt.
- **[Improve Your Einstein Segment Creation Results in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_segment_einstein_improve.htm&release=264.0.0&type=5)**  
    What happens if you receive unclear results, or if the results aren’t necessarily what you’re hoping for? Use these suggestions to gain more accurate results.

#### See Also

- [_Salesforce Help_: Einstein Generative AI and Trust](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_overview.htm&type=5&language=en_US)
- [_Salesforce Help_: Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US)