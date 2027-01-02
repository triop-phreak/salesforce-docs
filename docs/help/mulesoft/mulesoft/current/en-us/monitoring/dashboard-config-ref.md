---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 34ca89dd9a68cb8f313d6ee0131881da3059089b8b384469efd1a46ce51b6c95
title: Dashboard Configuration Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/monitoring/dashboard-config-ref.md
canonical_url: https://docs.mulesoft.com/monitoring/dashboard-config-ref
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d68b421e149674fad546d676411d2040cf97e1f20ed3ac4efe535fa8d7ef0b30
description: Reference for predefined values, identifiers, and configuration options for custom dashboards in MuleSoft Anypoint Monitoring.
products:
  - Monitoring
latest: true
---
---
product: Monitoring
description: Reference for predefined values, identifiers, and configuration options for custom dashboards in MuleSoft Anypoint Monitoring.
keywords: MuleSoft, Anypoint Monitoring, custom dashboards, dashboard configuration, dashboard reference, metrics configuration, advanced mode
---

# Dashboard Configuration Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Monitoring provides many predefined values and identifiers for your configurations.

## Date and Time Field Values

Many fields accept time and date interval values in the following format:

<table><colgroup><col> <col></colgroup><thead><tr><th colspan="2">Date and Time Fields</th></tr></thead><tbody><tr><td><p><code>w</code></p></td><td><p>Week, for example: <code>1w</code></p></td></tr><tr><td><p><code>d</code></p></td><td><p>Day, for example: <code>1d</code></p></td></tr><tr><td><p><code>h</code></p></td><td><p>Hour, for example: <code>1h</code></p></td></tr><tr><td><p><code>m</code></p></td><td><p>Minute, for example: <code>1m</code></p></td></tr><tr><td><p><code>s</code></p></td><td><p>Second, for example: <code>1s</code></p></td></tr><tr><td><p><code>ms</code></p></td><td><p>Millisecond, for example: <code>1ms</code></p></td></tr></tbody></table>

## Metrics Available to Charts

Metrics are available to basic and advanced mode chart configurations.

- [Basic Mode Metrics for Applications](#metrics_basic)

- [Basic Mode Metrics for APIs](#metrics_apis)

- [Advanced Mode Metrics for Applications](#metrics_advanced)

- [Advanced Mode Metrics for APIs](#advanced_apis)

### Basic Mode Metrics for Applications

These metrics are available when you configure basic mode chart using the **Application Panel**
setting.

Run your Mule app on a supported Mule runtime version. For supported versions, see
[Mule Runtime Release Notes](https://docs.mulesoft.com/release-notes/mule-runtime/mule-esb).

<table><colgroup><col> <col></colgroup><thead><tr><th>Basic Metrics</th><th>Unit</th></tr></thead><tbody><tr><td><p>Inbound - Average Request Count by Endpoint</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Inbound - Average Request Count by Flow</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Inbound - Average Response Count by Endpoint</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Inbound - Average Response Count by Flow</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Inbound - Failure Average Request Count by Endpoint</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Inbound - Failure Average Request Count by Flow</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Inbound - Failure Average Response Time by Endpoint</p></td><td><p><code>ms</code></p></td></tr><tr><td><p>Inbound - Failure Average Response Time by Flow</p></td><td><p><code>ms</code></p></td></tr><tr><td><p>Inbound - Success Average Request Count by Endpoint</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Inbound - Success Average Request Count by Flow</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Inbound - Success Average Response Time by Endpoint</p></td><td><p><code>ms</code></p></td></tr><tr><td><p>Inbound - Success Average Response Time by Flow</p></td><td><p><code>ms</code></p></td></tr><tr><td><p>JVM - CPU % Utilization</p></td><td><p><code>percent</code></p></td></tr><tr><td><p>JVM - CPU Load Average</p></td><td><p><code>percent</code></p></td></tr><tr><td><p>JVM - Classes Loaded</p></td><td><p><code>short</code></p></td></tr><tr><td><p>JVM - Classes Loaded Total</p></td><td><p><code>short</code></p></td></tr><tr><td><p>JVM - Classes Unloaded</p></td><td><p><code>short</code></p></td></tr><tr><td><p>JVM - Code Cache Committed</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - Code Cache Init</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - Code Cache Max</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - Code Cache Used</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - Compressed Class Space Committed</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - Compressed Class Space Total</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - Compressed Class Space Used</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - Garbage Collection Count</p></td><td><p><code>short</code></p></td></tr><tr><td><p>JVM - Garbage Collection Time</p></td><td><p><code>ms</code></p></td></tr><tr><td><p>JVM - Heap Committed</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - Heap Used</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - JVM Uptime</p></td><td><p><code>ms</code></p></td></tr><tr><td><p>JVM - Memory Utilization</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - Metaspace Committed</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - Metaspace Init</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - Metaspace Max</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - Metaspace Used</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - Par Eden Committed</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - Par Eden Init</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - Par Eden Max</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - Par Eden Used</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - Par New Collection Count</p></td><td><p><code>short</code></p></td></tr><tr><td><p>JVM - Par New Collection Time</p></td><td><p><code>ms</code></p></td></tr><tr><td><p>JVM - Par Survivor Committed</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - Par Survivor Init</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - Par Survivor Max</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - Par Survivor Used</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - Tenured Gen Committed</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - Tenured Gen Init</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - Tenured Gen Max</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - Tenured Gen Used</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - Thread count - Server</p></td><td><p><code>short</code></p></td></tr><tr><td><p>JVM - Total System Memory</p></td><td><p><code>bytes</code></p></td></tr><tr><td><p>JVM - Total System Processors</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Outbound - Average Request Count by Endpoint</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Outbound - Average Request Count by Flow</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Outbound - Average Response Time by Endpoint</p></td><td><p><code>ms</code></p></td></tr><tr><td><p>Outbound - Average Response Time by Flow</p></td><td><p><code>ms</code></p></td></tr><tr><td><p>Outbound - Failure Average Request Count by Endpoint</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Outbound - Failure Average Request Count by Flow</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Outbound - Failure Average Response Time by Endpoint</p></td><td><p><code>ms</code></p></td></tr><tr><td><p>Outbound - Failure Average Response Time by Flow</p></td><td><p><code>ms</code></p></td></tr><tr><td><p>Outbound - Success Average Request Count by Endpoint</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Outbound - Success Average Request Count by Flow</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Outbound - Success Average Response Time by Endpoint</p></td><td><p><code>ms</code></p></td></tr><tr><td><p>Outbound - Success Average Response Time by Flow</p></td><td><p><code>ms</code></p></td></tr></tbody></table>

### Basic Mode Metrics for APIs

These metrics are available when you configure basic mode chart using the **API Panel** setting.

<table><colgroup><col> <col></colgroup><thead><tr><th>Basic Metrics</th><th>Unit</th></tr></thead><tbody><tr><td><p>Average Response Time by Instance</p></td><td><p><code>ms</code></p></td></tr><tr><td><p>Failed Requests by Instance</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Failures by Method</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Failures by Path</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Failures by Response Code</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Policy Violations by Instance</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Policy Violations by Outcome</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Policy Violations by Path</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Policy Violations by Violation ID</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Requests Volume by Instance</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Requests by Client ID</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Requests by Client IP</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Requests by Method</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Requests by Path</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Requests by Performance</p></td><td><p><code>ms</code></p></td></tr><tr><td><p>Requests by Response Code</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Slow Requests</p></td><td><p><code>ms</code></p></td></tr></tbody></table>

The retention period for basic mode metrics for APIs is two hours.

These metrics are available if you use basic mode for APIs using the **API Analytics Panel** setting
(deprecated):

<table><colgroup><col> <col></colgroup><thead><tr><th>Basic Metrics</th><th>Unit</th></tr></thead><tbody><tr><td><p>Requests by HTTP Policy Violation</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Requests by HTTP Respond Code</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Requests by Method</p></td><td><p><code>short</code></p></td></tr><tr><td><p>Requests by Instance</p></td><td><p><code>short</code></p></td></tr></tbody></table>

### Advanced Mode Metrics for Applications

These metrics are available when you use **Advanced** mode for apps:

<table><caption>Table 1. Advanced Metrics for Apps</caption> <colgroup><col> <col> <col></colgroup><thead><tr><th>Metric</th><th>Key (From clause)</th><th>Available Field Values (Select clause)</th></tr></thead><tbody><tr><td><p>Application Inbound Metrics</p></td><td><p><code>app_inbound_metric</code></p></td><td><div><div><ul><li><p><code>avg_request_count</code></p></li><li><p><code>avg_response_count</code></p></li></ul></div></div></td></tr><tr><td><p>Application Outbound Metrics</p></td><td><p><code>app_outbound_metric</code></p></td><td><div><div><ul><li><p><code>avg_request_count</code></p></li><li><p><code>avg_response_count</code></p></li></ul></div></div></td></tr><tr><td><p>Application Statistics</p></td><td><p><code>app_stats</code></p></td><td><div><div><ul><li><p><code>errorCount</code></p></li><li><p><code>messageCount</code></p></li><li><p><code>responseTime</code></p></li></ul></div></div></td></tr><tr><td><p>Disk Statistics</p></td><td><p><code>disk_stats</code></p></td><td><div><div><ul><li><p><code>disk_used</code></p></li><li><p><code>disk_free</code></p></li></ul></div></div></td></tr><tr><td><p>Eden Space</p></td><td><p><code>eden_space</code></p></td><td><div><div><p>N/A</p></div></div></td></tr><tr><td><p>JVM ClassLoader</p></td><td><p><code>jvm.classloading</code></p></td><td><div><div><ul><li><p><code>classes_loaded</code></p></li><li><p><code>classes_loaded_total</code></p></li><li><p><code>classes_unloaded</code></p></li></ul></div></div></td></tr><tr><td><p>JVM CPU</p></td><td><p><code>jvm.cpu.operatingsystem</code></p></td><td><div><div><ul><li><p><code>available_processors</code></p></li><li><p><code>cpu</code></p></li><li><p><code>load_average</code></p></li><li><p><code>total_physical_memory_size</code></p></li></ul></div></div></td></tr><tr><td><p>JVM Garbage Collection</p></td><td><p><code>jvm.garbagecollector.marksweepcompact</code></p></td><td><div><div><ul><li><p><code>gc_marksweep_collection_count</code></p></li><li><p><code>gc_marksweep_collection_time</code></p></li></ul></div></div></td></tr><tr><td><p>JVM Garbage Collection</p></td><td><p><code>jvm.garbagecollector.parnew</code></p></td><td><div><div><ul><li><p><code>gc_par_new_collection_count</code></p></li><li><p><code>gc_par_new_collection_time</code></p></li><li><p><code>gc_parnew_collection_count</code></p></li><li><p><code>gc_parnew_collection_time</code></p></li></ul></div></div></td></tr><tr><td><p>JVM Heap Total Memory</p></td><td><p><code>jvm.memory</code></p></td><td><div><div><ul><li><p><code>heap_committed</code></p></li><li><p><code>heap_total</code></p></li><li><p><code>heap_used</code></p></li></ul></div></div></td></tr><tr><td><p>JVM Memory “Code Cache”</p></td><td><p><code>jvm.memory.code_cache</code></p></td><td><div><div><ul><li><p><code>committed_memory</code></p></li><li><p><code>init_memory</code></p></li><li><p><code>max_memory</code></p></li><li><p><code>used_memory</code></p></li></ul></div></div></td></tr><tr><td><p>JVM Memory Compressed</p></td><td><p><code>jvm.memory.compressed_class_space</code></p></td><td><div><div><ul><li><p><code>committed_memory</code></p></li><li><p><code>init_memory</code></p></li><li><p><code>max_memory</code></p></li><li><p><code>used_memory</code></p></li></ul></div></div></td></tr><tr><td><p>JVM Memory Metaspace</p></td><td><p><code>jvm.memory.metaspace</code></p></td><td><div><div><ul><li><p><code>committed_memory</code></p></li><li><p><code>init_memory</code></p></li><li><p><code>max_memory</code></p></li><li><p><code>used_memory</code></p></li></ul></div></div></td></tr><tr><td><p>JVM Memory (Par Eden Space)</p></td><td><p><code>jvm.memory.par_eden_space</code></p></td><td><div><div><ul><li><p><code>par_eden_committed</code></p></li><li><p><code>par_eden_total</code></p></li><li><p><code>par_eden_used</code></p></li></ul></div></div></td></tr><tr><td><p>JVM Memory (Survivor Space)</p></td><td><p><code>jvm.memory.par_survivor_space</code></p></td><td><div><div><ul><li><p><code>par_survivor_committed</code></p></li><li><p><code>par_survivor_total</code></p></li><li><p><code>par_survivor_used</code></p></li></ul></div></div></td></tr><tr><td><p>JVM Memory (Tenured Generation)</p></td><td><p><code>jvm.memory.tenured_gen</code></p></td><td><div><div><ul><li><p><code>committed_memory</code></p></li><li><p><code>init_memory</code></p></li><li><p><code>max_memory</code></p></li><li><p><code>used_memory</code></p></li></ul></div></div></td></tr><tr><td><p>JVM Runtime</p></td><td><p><code>jvm.runtime</code></p></td><td><div><div><ul><li><p><code>jvm_uptime</code></p></li></ul></div></div></td></tr><tr><td><p>JVM Thread Count</p></td><td><p><code>jvm.threading</code></p></td><td><div><div><ul><li><p><code>thread_count</code></p></li></ul></div></div></td></tr><tr><td><p>Operating System</p></td><td><p><code>operatingsystem</code></p></td><td><div><div><ul><li><p><code>cpu_steal_time</code></p></li><li><p><code>cpu_io_wait</code></p></li></ul></div></div></td></tr><tr><td><p>Survivor Space</p></td><td><p><code>survivor_space</code></p></td><td><div><div><p>N/A</p></div></div></td></tr></tbody></table>

### Advanced Mode Metrics for APIs

These metrics are available if you use advanced mode for APIs using the **API Panel** setting:

<table><caption>Table 2. Advanced Metrics for APIs</caption> <colgroup><col> <col> <col></colgroup><thead><tr><th>Metric</th><th>Key (From clause)</th><th>Available Field Values (Select clause)</th></tr></thead><tbody><tr><td><p>API Client IP</p></td><td><p><code>api_client_ip_metric</code></p></td><td><div><div><ul><li><p><code>request_size.count</code></p></li></ul></div></div></td></tr><tr><td><p>API Path</p></td><td><p><code>api_path_metric</code></p></td><td><div><div><ul><li><p><code>request_size.count</code></p></li><li><p><code>response_time.sum</code></p></li></ul></div></div></td></tr><tr><td><p>API Summary</p></td><td><p><code>api_summary_metric</code></p></td><td><div><div><ul><li><p><code>request_size.count</code></p></li><li><p><code>response_time.sum</code></p></li></ul></div></div></td></tr></tbody></table>

## Markdown Syntax Support

Some Anypoint Monitoring fields, such as text graph fields in a custom dashboard, accept Markdown.
Markdown is a lightweight syntax for styling all forms of writing. For information about the
Markdown syntax, see [Markdown](https://en.wikipedia.org/wiki/Markdown).

## HTML Support

Some Anypoint Monitoring fields, such as Text graph fields in a custom dashboard, accept HTML
elements (or tags).

### HTML Titles

Titles

```html
<h1>Title 1</h1>
<h2>Title 2</h2>
<h3>Title 3</h3>
```

### HTML Emphasis

HTML Emphasis Example

```html
<i>This text will be italic</i><br />
<em>This will also be italic</em><br />

<b>This text will be bold</b><br />
<strong>This will also be bold</strong><br />
<br />
<em>You <b>can</b> combine them</em><br />
```

### HTML Lists

Unordered List Example

```html
<ul>
  <li>Item 1</li>
  <li>Item 2 is <b>bold</b></li>
  <ul>
    <li>Item 2a</li>
    <li>Item 2b</li>
  </ul>
</ul>
```

Ordered List Example

```html
<ol type="1">
  <li>Item 1</li>
  <li>Item 2</li>
  <li>Item 3</li>
  <ol>
    <li>Item 3a</li>
    <li>Item 3b</li>
  </ol>
</ol>
```

### Images

Image Example

```html
<img
  src="https://www.mycompany.com/content/dam/usa/logo/m_logo.png"
  alt="MyCompany's Logo"
  height="50"
  width="50"
/>
```

### Links

Link Example

```html
<a href="https://www.mycompany.com/us/en-us.html">Visit mycompany.com!</a>
```

### Blockquotes

Blockquote Example

```html
As John F. Kennedy said:

<blockquote>
  And so, my fellow Americans, ask not what your country can do for you -- ask what you can do for
  your country.
</blockquote>
```

### Code and Preformatted Text

- Code: `<code>A piece of computer code</code>`

- Preformatted text:

  Pre Tag Example

  ```html
  <pre>
  Text in a pre element
  is displayed in a fixed-width
  font, and it preserves
  both      spaces and
  line breaks
  </pre>
  ```

### Tables

Table Example

```html
<table style="width:100%">
  <tr>
    <th>Firstname</th>
    <th>Lastname</th>
    <th>Age</th>
  </tr>
  <tr>
    <td>Jill</td>
    <td>Smith</td>
    <td>50</td>
  </tr>
  <tr>
    <td>Eve</td>
    <td>Jackson</td>
    <td>94</td>
  </tr>
</table>
```

### Strikethrough

Strike Examples

```html
<p> You can use the <strike>strike tag</strike>.</p>

<p>You can also use <del> (<del>del</del>) and <s> (<s>s</s>).</p>
```

### HTML Style Attribute

Style Attribute Examples

```html
<h1 style="color:blue; text-align:center;">A heading</h1>

<h2 style="font-family:verdana; color:red">A heading</h2>

<p style="font-family:courier; color:green; font-size:300%;">A paragraph.</p>
```

### Embedded Styling

It is possible to render the entire HTML page with embedded styling.

Style Tag Example

```html
<!DOCTYPE html>
<html>
  <head>
    <style>
      ul {
        list-style-type: none;
        margin: 0;
        padding: 0;
        overflow: hidden;
        background-color: #333333;
      }

      li {
        float: left;
      }

      li a {
        display: block;
        color: white;
        text-align: center;
        padding: 16px;
        text-decoration: none;
      }

      li a:hover {
        background-color: #111111;
      }
    </style>
  </head>
  <body>
    <ul>
      <li><a href="#home">Home</a></li>
      <li><a href="#news">News</a></li>
      <li><a href="#contact">Contact</a></li>
      <li><a href="#about">About</a></li>
    </ul>
  </body>
</html>
<hr />
<p>&copy; 2004 Foo Corporation</p>
```

Note that you can use HTML entities like `&copy;` for copyright.
