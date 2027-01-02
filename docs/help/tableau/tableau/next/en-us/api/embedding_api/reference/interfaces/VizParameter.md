---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 902cea0bb326296d4b3d1c682813a47e4a356bef7319dd2f87aa5349b63827c9
title: VizParameter | Tableau Embedding API
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/embedding_api/reference/interfaces/VizParameter.md
canonical_url: https://help.tableau.com/v0.0/api/embedding_api/en-us/reference/interfaces/VizParameter.html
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