---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb0438cd453644f20895f62fd05c8c369c273853fd2e3bc3a8459e104e583acd
title: ConnectApi.PresentationContentInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/apex-reference/apex-connect-api-input-presentation-content-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-connect-api-input-presentation-content-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee4639555fc898e0da912af1348298d6c66cb085eba577a4dabd26b3a3e09d3a
products:
  - Life Sciences
---

# ConnectApi.PresentationContentInputRepresentation

Input representation for creating or updating presentation content.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`contentType`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Type of content, such as:<ul><li>`PRESENTATION_PDF`</li><li>`PRESENTATION_ZIP`</li><li>`PRESENTATION_PAGE`</li></ul>|65.0|
|`pages`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<`ConnectApi.PageRepresentation`>|List of presentation pages and their associated metadata.|65.0|
|`presentation`|`ConnectApi.PresentationRepresentation`|Representation of the presentation, including its name, ID, and other properties.|65.0|

