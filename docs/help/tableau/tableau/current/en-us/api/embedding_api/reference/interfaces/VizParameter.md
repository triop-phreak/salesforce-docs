---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d828ec61aa5a972ed427c131cad1227131eca255a26fbbead7c33d7dd5b8df17
title: VizParameter | Tableau Embedding API
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/reference/interfaces/VizParameter.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/reference/interfaces/VizParameter.html
source_site: help.tableau.com
content_type: documentation
content_hash: 6d4fe006b5d2b4e70adeeb7d9636cf6a059899b5d70df4e1174097bbcb74f129
description: Documentation for Tableau Embedding API
---
- VizParameter

# Interface VizParameter

VizParameters are used to set Parameter values on the viz.

- ```
    
    ```

\`\`\`

interface VizParameter {  
    [name](#name): string;  
    [value](#value): string;  
}

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/VizInterfaces.ts:735

##### Index

### Properties

[name](#name) [value](#value)

## Properties

### name[](#name)

name: string

Name of the parameter to be set.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/VizInterfaces.ts:739

### value[](#value)

value: string

Valid value for the parameter being set.

- Defined in packages/api-external-contract-js/src/ExternalContract/Embedding/VizInterfaces.ts:744

### Settings

Member Visibility

- Protected
- Inherited
- External

ThemeOSLightDark

### On This Page

Properties

[name](#name)[value](#value)