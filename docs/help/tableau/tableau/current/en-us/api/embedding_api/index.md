---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 415798cd1032210bb953a4d7646d9f0fa2d0cb9d6c10f49327df11774a60be73
title: Tableau Embedding API v3
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/index.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/index.html
source_site: help.tableau.com
content_type: documentation
content_hash: 2807681d955093f7977506727bcaf2e0a402a8bb5c1be40d7f387c7dd7917663
description: Documentation for the Tableau Embedding API
---
# Tableau Embedding API v3

  

Use the Tableau Embedding API v3 to integrate Tableau visualizations into your own web applications. Harness the power of the Embedding API to add custom controls, and take advantage of modern, secure methods of authentication that allow users to interact with the visualization from your web application.

* * *

## Introducing the Embedding API v3

The Tableau Embedding API v3 provides you an easy way to embed and integrate Tableau views in your web apps and web pages. The Tableau Embedding API v3 provides for the next-level of enhancements over the Tableau JavaScript API v2. The Tableau Embedding API v3 features a redesigned process for embedding to make your life easier, to modernize the experience, and to enable new functionality.

Some parts of using the Embedding API v3 are the same as the JavaScript API v2, and others have just slightly different syntax. But the biggest difference is the initialization of the API, where you can now use web components.

[Web components](https://www.webcomponents.org/introduction) are a standard available in all modern browsers, that allow you to add custom, and 3rd party, functionality to your web page using HTML syntax as easily as adding an `image`, `link`, or `div`. Using the web component technology, we have created a `<tableau-viz>` component that you can use to add visualizations to your web pages.

- For more information about the differences between the Embedding API v3 and the JavaScript API v2, see [Upgrade from Tableau JavaScript v1 and v2](https://help.tableau.com/current/api/embedding_api/en-us/docs/embedding_api_migration_guide.html).
- For an overview and demonstration of the Embedding API v3 in action, see the TC 21 talk, [A New Era in Tableau Embedding](https://www.tableau.com/events/tc/2021/new-era-tableau-embedding-introducing-embedding-api-v3).
- The Embedding API v3 is under active development, join the [Tableau Developer Program](https://www.tableau.com/developer) and keep up-to-date with the coming features.

## Getting started with embedding

Embedding a Tableau visualization on a web page is straight-forward and only involves a few steps.

### 1\. Link to the Embedding API library

Starting with Tableau 2021.4, the Embedding API v3 library is hosted on Tableau Server, Tableau Cloud, Tableau Public, and on the Tableau CDN (`https://embedding.tableauusercontent.com/`). The library (`tableau.embedding.3.n.n.min.js`) is a JavaScript ES6 module. To use the library in your web application, you need to set the `type` attribute to `module` in the `<script>` tags.

For example, to use the latest Embedding API v3 library on Tableau Public, you would use the following line of code on your web page:

```

<script type="module" src="https://public.tableau.com/javascripts/api/tableau.embedding.3.latest.min.js"></script>

```

For more information about the Embedding API v3 library file, see [Access the Embedding API](https://help.tableau.com/current/api/embedding_api/en-us/docs/embedding_api_get.html).

### 2\. Add the Tableau viz web component

For the Embedding API v3, the initialization step is now easier than it was for the Tableau JavaScript API v2. You can initialize the API as part of your HTML code when you use to the `<tableau-viz>` web component. For example, the following code is all you need to embed a Tableau view into your HTML pages.

```

<tableau-viz id="tableauViz"       
  src='https://my-server/views/my-workbook/my-view'>
</tableau-viz>

```

You can also use the Embedding API and JavaScript code to create and configure the Tableau Viz object if you need programmatic control over the embedded view. For more information, see [Use JavaScript to initialize the API and embed the view](https://help.tableau.com/current/api/embedding_api/en-us/docs/embedding_api_basic.html#use-javascript-to-initialize-the-api-and-embed-the-view).

### 3\. Customize the Tableau viz web component

To specify options on how to initialize the viz, you can add those as attributes of the `<tableau-viz>` element. For example, you can use attributes to show or hide the toolbar, or tabs, set the height and width of the viz, and set the device layout. For more information about the attributes you can use, see [Configure TableauViz objects and components](https://help.tableau.com/current/api/embedding_api/en-us/docs/embedding_api_basic.html#configure-tableauviz-objects-and-components).

```

<tableau-viz id="tableauViz"     
  src="https://my-server/views/my-workbook/my-view"     
  device="phone" toolbar="bottom" hide-tabs>
</tableau-viz> 

```

## Example of basic embedding

Here’s the code:

```

<script type="module" src="https://public.tableau.com/javascripts/api/tableau.embedding.3.latest.min.js"></script>


<tableau-viz id="tableauViz"       
  src='https://public.tableau.com/views/Superstore_embedded_800x800/Overview'      
  toolbar="bottom" hide-tabs>
</tableau-viz>

```

Here’s what it looks like when you put the code in a web page:

* * *

## What’s next?

To see what more you can do with the Embedding API v3:

- See [Basic Embedding Using the Tableau Web Component](https://help.tableau.com/current/api/embedding_api/en-us/docs/embedding_api_basic.html)
- Refer to the [API Reference](https://help.tableau.com/current/api/embedding_api/en-us/reference/index.html) documentation to become familiar with all the interfaces, methods and properties that you can use when embedding views.

#### Resources

- Step through the [Tableau Embedding API v3 Tutorial](https://help.tableau.com/current/api/embedding_api/en-us/tutorial/tutorial.htm) to learn about the Embedding API.
- Get hands-on experience, use the [Tableau Embedding Playground](https://developer.salesforce.com/tableau/embedding-playground/overview).
- Explore integration with JavaScript frameworks.
    
    - [Using the Tableau Embedding API React Components](https://help.tableau.com/current/api/embedding_api/en-us/docs/embedding_api_react.html).
    - Tableau Embedding API with AngularJS
        
        - [Embedding API Tutorial (AngularJS) - Part 1](https://www.tableau.com/developer/learning/embedding-api-tutorial-angularjs-part-1)
        - [Embedding API Tutorial (AngularJS) - Part 2](https://www.tableau.com/developer/learning/embedding-api-tutorial-angularjs-part-2)
        - [Embedding API Tutorial (AngularJS) - Part 3](https://www.tableau.com/developer/learning/embedding-api-tutorial-angularjs-part-3)

  

#### On This Page