---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 67e023c7774334437868c8915085f975abb8926d29b63d3b04eb7d025d627efb
title: Import and Implement an API Specification from a Local File
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/studio/import-api-specification-local-file.md
canonical_url: https://docs.mulesoft.com/studio/import-api-specification-local-file
source_site: docs.mulesoft.com
content_type: documentation
content_hash: eacdb2ce9ed578eff90b2716d2bdb00b6896f28a33d4a70e99e983074d6aa9d6
description: MuleSoft Documentation Site
products:
  - Studio
latest: true
---
---
product: Studio
---

# Import and Implement an API Specification from a Local File

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Import a RAML API specification from your local machine into a new Mule project. You can’t add a
local API specification to an existing Mule project. This task only works for RAML types of API
specifications.

1.  In the taskbar of the Anypoint Studio display, select **File** > **New** > **Mule Project**.

2.  Type a name for your project.

3.  Select a Mule runtime engine version.

4.  In the **API Specification** section, select the **From MuleSoft VCS or Local Files** tab.

5.  In the **Location** field, type the location of your local API, or click the **…​** button and
    select **Browse Files**. You can import either a RAML file or an entire .zip file bundle if your
    API has schemas and examples.

6.  Click **Finish**.

Studio scaffolds your API specification. If you choose not to create flows out of your API
specification, unselect the **Scaffold Flows From These API Specifications** checkbox.

You can import more than one API. You can select the API you want to scaffold flows and check the
**Scaffold selected API specifications** checkbox so that Studio generates the flow based on the
imported API.

## See Also

- [Design, Publish, and Implement API Specifications in Anypoint Studio](https://docs.mulesoft.com/studio/api-development-studio)

- [Sync Your API Projects with MuleSoft VCS Using API Sync](https://docs.mulesoft.com/studio/api-sync)

- [Add Your Anypoint Platform Account to Access Organization Resources](https://docs.mulesoft.com/studio/set-credentials-in-studio-to)
