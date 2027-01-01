---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5deff8c213774c4c3ac45159c7c7b0a9856e33ab21f46c9446139da8a7e18937
title: Create the Atom XSL File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_configure_xsl_solr_federated_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_configure_xsl_solr_federated_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c43c1d0ed5b1e0aabb2f4e29e5306a4bd30c5d5c8b93fcd507cc028b62a6abc
description: To transform the Solr default search results from JSON to XML Atom, you create an XSL file. Solr provides example files that you can customize for your server.
products:
  - Cross Cloud
release: "264"
---
# Create the Atom XSL File

To transform the Solr default search results from JSON to XML Atom, you create an XSL file. Solr provides example files that you can customize for your server.

1. Find a sample Atom XSL file from the Solr distribution at solr.6.5.1/server/solr/configsets/sample\_techproducts\_configs/xslt/example\_atom.xsl.
2. Save the file in the xslt folder that has the example xsl file.
3. In the `entry` section, edit the `name`, `features`, and `timestamp` names of the `title`, `summary`, and `updated` fields, respectively. This section transforms the search results into Atom. When changing the names, review the example XML files in the solr.6.5.1/example/exampledocs folder created when Solr was installed. Or run a search against Solr, and review the JSON search results.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-search-264-0-0-production-enus/955d4620-656b-4617-b93a-3cb88c891a5e/images/icon_example.png)

Example

Here’s an example of an Atom XSL file.

```
 <!-- search results xslt -->
  <xsl:template match="doc">
    <xsl:variable name="id" select="str[@name='id']"/>
    <entry>
      <title><xsl:value-of select="str[@name='name']"/></title>
      <link href="http://localhost:8983/solr/select?q={$id}"/>
      <id>tag:localhost,2007:<xsl:value-of select="$id"/></id>
      <summary><xsl:value-of select="arr[@name='features']"/></summary>
      <updated><xsl:value-of select="date[@name='timestamp']"/></updated>
    </entry>
  </xsl:template>
```