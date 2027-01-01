---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69972389a4027859dde8ec336f68234e2e7c8b6ce36c6f78c2a6f8c777dee0b4
title: MDP Create a Data Classification Rule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_harmonize_classify_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_harmonize_classify_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4e3ef8692134399fd223f5212fe1b8f6ab450d4051367f4879679d8e8b28648
description: Create a classification rule to classify your data. You can upload a classification file or define the classification from scratch.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Create a Data Classification Rule

Create a classification rule to classify your data. You can upload a classification file or define the classification from scratch.

1. From the **Harmonize** tab, select **Harmonization Center** and then **Data Classifications**.
2. Click **Add New**.
3. Define the classification rule:
    
    ![Create classification rule panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/dato_harmonize_classify.png)
    
    1. Enter a name (1).
    2. Select the dimension the classification rule applies to (2).
    3. Upload a classification file or create one (3).
    4. Determine what to do with unclassified values (4.).
        
        - Select **Default String** to return a default string whenever unclassified values are found. You can change the string if necessary.
        - Select **Return Source Dimension** if you don’t want the unclassified values to be aggregated.
    5. After the classification loads, set the Key and Value columns and control the way MDP classifies the values.
4. Click **Done**.
    
    After the classification rule is created, a data stream is created automatically.

#### See Also

- [MDP Create a Classification File from Scratch](https://help.salesforce.com/s/articleView?id=mktg.mcidp_harmonize_classify_files_create.htm&release=264.0.0&type=5 "When creating classification rules you either upload a classification file or you create it from scratch. The file tells MDP how to classify your data.")
- [MDP Configure Classification Rules](https://help.salesforce.com/s/articleView?id=mktg.mcidp_harmonize_classify_configure.htm&release=264.0.0&type=5 "After you upload or create a classification file using data classification, customize and configure the columns in your file. Determine which column is the Key column and which is the Value column. Control the way the system recognizes values in your file as well.")