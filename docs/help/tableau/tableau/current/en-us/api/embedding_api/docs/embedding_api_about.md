---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 90f96ae70896eb225374e8770236905204976eed7dd9896530849e0cf120d049
title: About the Embedding API v3
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/embedding_api/docs/embedding_api_about.md
canonical_url: https://help.tableau.com/current/api/embedding_api/en-us/docs/embedding_api_about.html
source_site: help.tableau.com
content_type: documentation
content_hash: df827e0d390789c099b251fc974459f09ecf9aec9e873b4620dd98af6c7b98a9
description: Documentation for the Tableau Embedding API
---
# About the Embedding API v3

  

The Embedding API v3 is a modern JavaScript library that supports Tableau viz web components. You can embed Tableau views in web pages and web applications using the JavaScript library methods directly, or embed views using the Tableau viz web components and attributes in your HTML code without using the API directly.

* * *

## Embedding API v3 interfaces

The top-level object is the `Viz` object. You can create, or instantiate, a `Viz` object as either a `TableauViz` object (to embed a view) or a `TableauAuthoringViz` object (to embed a web authoring view). From the `Viz` object, you can access all the workbooks, sheets, methods, and properties contained in the `Viz` object. You can also embed a view or a web authoring view using the Tableau web components (`<tableau-viz>` and `<tableau-authoring-viz>`). From these web components you can also access the `Viz` object for further processing. You configure the `Viz` objects or web components by setting attributes or properties. For information about creating a `Viz` object, see [Basic Embedding](https://help.tableau.com/current/api/embedding_api/en-us/docs/embedding_api_basic.html). For information about configuring the `Viz` object, see [Configure Embedding Objects and Components](https://help.tableau.com/current/api/embedding_api/en-us/docs/embedding_api_configure.html).

The Embedding API v3 provides a rich set of interfaces. The basic interfaces are shown in the following diagram. After you create the `Viz` object (in either viewing or authoring mode), you can navigate to the individual worksheets and elements in the view through these interfaces.

classDiagram class Viz Viz <|-- Workbook Workbook <|-- Sheet Sheet <|-- Dashboard Sheet <|-- Story Sheet <|-- Worksheet Viz: +height string Viz: +src string Viz: +width string Viz: +workbook Workbook Viz: ... Viz: +addEventListeners() Viz: +addFilter() Viz: ...() class Sheet{ +index: int +name: string ... } class Workbook { +name string +activeSheet Sheet ...() } class Worksheet { +isActive: bool +name: string ... +applyFilterAsync(): +getSelectedMarksAsync() : MarksCollection +getUnderlyingDataAsync(): DataTable ...() } class Dashboard { +index: int +isActive: bool ... +applyFilterAsync() +getFiltersAsync() ...() } class Story { +activeStoryPoint: StoryPoint +index: int ... +activateStoryPointAsync() +activateNextStoryPointAsync() ...() }

For example, if you have a `Viz` object, you can transverse the interfaces to apply a filter to the currently active worksheet, by first accessing the `workbook` and then the `activeSheet` property.

```
// create the viz object, assumes an <div> element exists with id="tableauViz"

import {
  TableauViz,
} from 'https://public.tableau.com/javascripts/api/tableau.embedding.3.latest.min.js';

const viz = new TableauViz();

viz.src = 'https://my-server/views/my-workbook/my-view';
viz.toolbar = 'hidden';

// add the viz object to the DOM
document.getElementById('tableauViz').appendChild(viz);

let sheet = viz.workbook.activeSheet;
sheet.applyFilterAsync("Container", ["Boxes"], FilterUpdateType.Replace);

```

For more information about the Embedding API v3 interfaces, see the [Embedding API Reference](https://help.tableau.com/current/api/embedding_api/en-us/reference/index.html).

* * *

## Importing the Embedding API v3 library

The Embedding API v3 library is available as a JavaScript ES6 module and requires some special considerations. To include the library in the HTML code for your web application, you need to set the `type` attribute to `module` in the `<script>` tags.

```

<script type="module" src="https://YOUR-SERVER/javascripts/api/tableau.embedding.3.latest.min.js"></script>

```

If you’re creating a JavaScript file(s) as part of your embedded web application, to improve load times, import just the features you need from the Embedding API v3 library. For example, you might import `TableauViz` to create the JavaScript object and `TableauEventType` to set an event listener. If you include your JavaScript file in your web application, be sure to set the `type` to `module` in the `<script>` tags in your HTML code.

```

import {
  TableauViz,
  TableauEventType,
} from 'https://public.tableau.com/javascripts/api/tableau.embedding.3.latest.min.js';

```

For more information about the use of modules, see [JavaScript modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules). For information about accessing the library and library compatibility, see [Access Tableau Embedding API v3](https://help.tableau.com/current/api/embedding_api/en-us/docs/embedding_api_get.html).

* * *

## Use Async/Await for methods that return promises

The Embedding API v3 provides a number of asynchronous methods, methods such as, `applyFilterAsync()`,`displayDialogAsync()`, or `getMarksAsync()`. These are methods that return promises. The Embedding API v3 supports the standard JavaScript ES6 Promises, including the async/await syntax of the ES2017. In the past, you might have used promise chaining (`.then` methods, sometimes combined with arrow function expressions `=>` ) to link the results from the asynchronous methods. Introduced in [ECMAScript 2017](https://262.ecma-international.org/8.0/), [`async/await`](https://www.w3schools.com/js/js_async.asp) operators provide an easier way to work with promises.

For example, the follow code snippet shows an event handler for a `MarkSelectionChanged` event. The `.then()` method handles the promise (the selected marks). If you want to further process the results with other asynchronous calls, add additional `.then()` methods.

```

function getSelectedMarks(event) {
    event.detail.getMarksAsync().then( (marksSelected) => {
      const numMarks = marksSelected.data[0].data.length;
      alert(`${numMarks} marks Selected`);
      // add additional asynchronous methods ...
    });  // add .then() methods for additional promises
}

```

To use the `async/await` statement for the same event handler, you declare the function to be an asynchronous function (`async`). And then use the `await` keyword for the call to the `getMarksAsync()` method, an asynchronous method that returns a promise. You can only use `await` in functions declared as an `async function`.

```

async function getSelectedMarks(event) {
    const marksSelected = await event.detail.getMarksAsync();
    const numMarks = marksSelected.data[0].data.length;
    alert(`${numMarks} marks Selected`);
    // call additional asynchronous methods with the await keyword
}


```

For more information, see [async function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) in the MDN docs.

* * *

## Understanding when Embedding API promises resolve

Some Embedding API methods that return promises, such as `selectMarksByValueAsync`, might resolve when the action they perform was initiated, and not necessarily when the action was completed. This means the viz could still be rendering when the promise resolves. Similarly, if you are using event listeners, events such as `MarksSelectionChanged` might be triggered when the action is initiated and not necessarily when the action is completed. This is done so that the Embedding API performance isn’t affected by large vizzes that might take longer to render.

If you’re trying to perform a task, such as taking a screenshot of a viz after marks are selected, we recommend that you add a reasonable delay to the task after the promise resolves or after the event is triggered.

  

#### On This Page