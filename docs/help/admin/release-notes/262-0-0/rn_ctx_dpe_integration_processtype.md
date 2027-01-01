---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a50fe67a6672390ccd668f3d67f640785835dccdfa68549282da5536a7c07c40
title: Categorize Transformation Definitions with the Context Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_ctx_dpe_integration_processtype.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_ctx_dpe_integration_processtype.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9783af450d68976c51b0ed80aaa6a24a565890738e512ddc22316cbb6168ed3
description: Keep your transformation definitions separate and manageable within the broader Data Processing Engine (DPE) ecosystem. By associating definitions with the Context Service process type, you get more control over custom rules, validations, and row limits. When you create a transformation definition from a context definition, it automatically uses the Context Service process type. You can also select Context Service from the Process Type dropdown when setting up a definition manually in DPE.
products:
  - Cross Cloud
release: "262"
---
# Categorize Transformation Definitions with the Context Service

Keep your transformation definitions separate and manageable within the broader Data Processing Engine (DPE) ecosystem. By associating definitions with the Context Service process type, you get more control over custom rules, validations, and row limits. When you create a transformation definition from a context definition, it automatically uses the Context Service process type. You can also select Context Service from the Process Type dropdown when setting up a definition manually in DPE.

**Where:** This change applies to Lightning Experience in Developer, Enterprise, Professional, and Unlimited editions where Context Service and Data Processing Engine are available.

**Who:** To manage transformation definitions, in addition to Context Service, your org must have Salesforce Document Generation, Data Processing Engine, and Data Processing Engine On Demand access.

**How:** From Setup, go to the Transform tab of a context definition to create a transformation definition.

#### See Also

- [_Salesforce Help_: Transform a Context Definition](https://help.salesforce.com/s/articleView?id=ind.ctx_transform_with_dpe.htm&language=en_US)