---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9789a4d85cc23005dad86f0b9d118dc97694ec82cbaa3cdac368dd09810f9ef3
title: MDP Configure Classification Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_harmonize_classify_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_harmonize_classify_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6ba8e80c583a890580eb05ca3ab0c87eb8654a70080e3bf31824dd9c02bba0c
description: After you upload or create a classification file using data classification, customize and configure the columns in your file. Determine which column is the Key column and which is the Value column. Control the way the system recognizes values in your file as well.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Configure Classification Rules

After you upload or create a classification file using data classification, customize and configure the columns in your file. Determine which column is the Key column and which is the Value column. Control the way the system recognizes values in your file as well.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)

Note If you’re using LiteConnect dimensions when classifying, the Match Type is limited to Exact Match only, and Case Sensitivity is disabled.

1. From the **Harmonize** tab, select **Harmonization Center** and then **Data Classification**.
2. Edit a classification rule, or create one.
3. Here’s an example of a classification rule:
    
    ![Example of a classification rule matching car model to category](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/dato_harmonize_rule.png)
    
    - **Key Column** (Car Model: notice the key icon) - The column that contains the unique dimension values on which the classification is applied. The key column is Ford Fusion.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)
        
        Note If you upload or create a file that doesn’t contain a column with unique Dimension values, MDP highlights the duplicate values for you. You can then use the in-line editing tool to remove them.
    - **Value Column** (Car Category ) - The column that displays the classification values. In this example, both Ford Fusion and Honda CR-V were classified as Family.
4. To control how MDP classifies the values for the Key and Value columns and when classification takes place, click **Options**.
    
    - **None** — Excludes the column from your classification rule entirely.
    - **Set as KEY** — Sets the column as the Key column and defines how you want to determine the value.
    - **Exact Match** — (Selected by default) The full Dimension value must be matched with one of the keys in order for classification to take place.
    - **Key Contains Dimension** — The values in the Key column contain the values in the Source Dimension.
    - **Dimension Contains Key** — The values in the Source Dimension contain the values in the Key column.
    - **Case Sensitive** — Dimension values must be capitalized the same as the Key Values for the classification to apply.
    - **Set as Value** — Sets the Key column as the Value column instead, or vice versa if you’re editing the Value column.

- **[MDP Classification Rule Example](https://help.salesforce.com/s/articleView?id=mktg.mcidp_harmonize_classify_configure_example.htm&release=264.0.0&type=5)**  
    This table shows how configuration types affect data classification and what happens when data is classified.