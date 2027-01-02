---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e678d3058dd07cb4b414bdcf52d01526660f93070785ee1dfe478a9b6e3e25d3
title: Basic Embed
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/js_api/JavaScriptAPI/js_api_sample_basic_embed.md
canonical_url: https://help.tableau.com/v0.0/api/js_api/en-us/JavaScriptAPI/js_api_sample_basic_embed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb093c052fa25cd48d4859035268574065f9abe6e7cc5ef3414f7b1ad6442680
description: Important changes for the Tableau JavaScript API
---
[Skip to main content](#main-content)

# Basic Embed

**Important changes for the Tableau JavaScript API**

As of February 2024, the Tableau JavaScript API is deprecated. Use the Embedding API v3 instead for embedding interactive views into web pages and applications. For guidance on embedding Tableau views, see the [Tableau Embedding API v3 Help](https://help.tableau.com/current/api/embedding_api/en-us/index.html).

Embed a visualization in a `div` element.

  

* * *

  

```
<!DOCTYPE html>
<html>

<head>
    <title>Basic Embed</title>

    <script type="text/javascript"
	    src="https://public.tableau.com/javascripts/api/tableau-2.min.js"></script>
    <script type="text/javascript">
        function initViz() {
            var containerDiv = document.getElementById("vizContainer"),
                url = "http://public.tableau.com/views/RegionalSampleWorkbook/Storms",
                options = {
                    hideTabs: true,
                    onFirstInteractive: function () {
                        console.log("Run this code when the viz has finished loading.");
                    }
                };

            var viz = new tableau.Viz(containerDiv, url, options);
            // Create a viz object and embed it in the container div.
        }
    </script>
</head>

<body onload="initViz();">
    <div id="vizContainer" style="width:800px; height:700px;"></div>
</body>

</html>
```