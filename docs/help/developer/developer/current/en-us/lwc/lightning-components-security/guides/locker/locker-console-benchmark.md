---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: afc395785967b11c623136408c544c39e8e555ccc751fb420ca2033f256e7b94
title: Benchmark Lightning Locker Effect on JavaScript Code
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lightning-components-security/guides/locker/locker-console-benchmark.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-components-security/guide/locker-console-benchmark.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43259a031025fa41da1a18136c1057965709a8025af5249d192ee79ebfaec3d6
products:
  - Security
---
# Benchmark Lightning Locker Effect on JavaScript Code

Benchmark your JavaScript code with and without Lightning Locker and view relative performance metrics.

Benchmarking enables you to see the performance difference with Lightning Locker enabled and disabled, without requiring you to create an app to test your component.

## Example

Let’s look at an example where you study the performance of a series of nested loops.

1. Paste this code into the code console.

   ```javascript
   function build(count) {
     var table = document.createElement("table");
     for (var contact = 0; contact < count; contact++) {
       for (var day = 0; day < 7; day++) {
         var tr = document.createElement("tr");
         var td = document.createElement("td");
         td.textContent = contact;
         tr.appendChild(td);
         for (var hour = 6; hour < 22; hour++) {
           td = document.createElement("td");
           td.className = "officeDivider";
           tr.appendChild(td);

           td = document.createElement("td");
           td.className = "officeHourIn";
           tr.appendChild(td);

           td = document.createElement("td");
           td.className = "officeHourIn";
           tr.appendChild(td);

           td = document.createElement("td");
           td.className = "officeHourIn";
           tr.appendChild(td);

           td = document.createElement("td");
           td.className = "officeHourIn";
           tr.appendChild(td);
         }
         table.appendChild(tr);
       }
     }
     return table;
   }
   build(10);
   ```

2. Click **Benchmark**.

   The FASTEST column in the results window shows that the code runs 16.11 times faster when Lightning Locker is disabled. This difference in speed is the cost of security, and whether the performance loss is acceptable depends on each specific case.

   ![Locker Console benchmark results for JavaScript code with DOM API calls inside nested loops](https://developer.salesforce.com/media/locker_console_benchmark_nested_loop.png '{"class": "image-framed"}')

The benchmark action allows you to tweak your code and see how the change affects running time. This rapid iterative process is useful when you're optimizing computationally intensive sections of the code.

## Example with Improved Performance

To show how to reduce the overhead of Lightning Locker, let's build the same table using a string of HTML and benchmark to evaluate the difference.

1. Paste this code into the code console.

   ```javascript
   function build(count) {
     var html = "<body>";
     for (var contact = 0; contact < count; contact++) {
       for (var day = 0; day < 7; day++) {
         html += "<td>" + contact + "</td>";
         for (var hour = 6; hour < 22; hour++) {
           html += "<td class='officeDivider'></td>";
           html += "<td class='officeHourIn'></td>";
           html += "<td class='officeHourIn'></td>";
           html += "<td class='officeHourIn'></td>";
           html += "<td class='officeHourIn'></td>";
         }
       }
     }
     html += "</body>";
     return html;
   }

   var div = document.createElement("div");
   div.innerHTML = build(10);
   ```

2. Click **Benchmark**.

   ![Locker Console benchmark results for JavaScript code without DOM API calls inside loops](https://developer.salesforce.com/media/locker_console_benchmark_improved_performance.png '{"class": "image-framed"}')

Because there are no DOM API calls, such as `document.createElement()`, inside the loops in this example, the performance of the `build()` function is similar whether Locker is on or off. The code runs 1.15 times faster when Lightning Locker is disabled, as opposed to 16.11 times faster in the previous example that had multiple DOM API calls.

Plain JavaScript is generally much faster than the DOM API, and the more often a section of code connects to the DOM, the slower the code runs. The DOM API causes most of the Locker overhead. Here, we accelerate the code by reducing the number of times we touch the DOM, which also greatly reduces the overall Locker overhead.

**See Also**

- [Locker Console Overview](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/locker-console.md)
