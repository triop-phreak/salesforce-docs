---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad4ace15955590a66dda4b5f6fe76e9ea4a2cbcf2c73210bf7749e53cee52a8e
title: About Data Optimization and Performance in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_data_optimization_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_data_optimization_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fc601b2af8cd57524401899bcd59eb4d1f8bc12862f66bdc8b76d391fe4dc84
description: Designer and the commission engine share the same underlying logic, which means the decisions you make during configuration directly affect statement performance at scale.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# About Data Optimization and Performance in Salesforce Spiff

Designer and the commission engine share the same underlying logic, which means the decisions you make during configuration directly affect statement performance at scale.

## Designer and the Commission Engine

Designer and the commission engine are foundationally similar but serve different purposes. Designer uses the commission engine to show calculation results in real-time, much like a spreadsheet. The commission engine calculates statements in isolation, with a fixed amount of memory and time allocated to each statement.

This table shows the key characteristics of each.

 
| Designer | Commission Engine |
| --- | --- |
| Shows calculation results in real-time as you build, similar to a spreadsheet. | Generates finalized commission statements, each calculated in isolation from the others. |
| Uses the commission engine under the hood, so its behavior reflects what the engine does in production. | Processes statements in no guaranteed order — one rep's statement doesn't block or influence another's. |
| Timeout errors in Designer signal that the same logic creates performance pressure in production. | Each statement receives a fixed allocation of memory and processing time. |
| Timeout or memory errors in Designer are a signal to optimize, but they don't always indicate a problem with statement calculation. Because Designer limits are lower, you might see errors in Designer that don't appear when the same logic runs as a statement. | If a statement exceeds its allocation, contact Salesforce Support to request an increase to the memory or time limits. |
| A good early-stage proxy for production performance — if it times out in Designer, it struggles in the engine. For larger, more complex plans, Designer errors might be unavoidable. In those cases, successful statement calculation is the appropriate target, as Designer success is not always achievable or required. | Only the data stored in Capture Trace is available for reporting. Turning off trace on a field removes it from reports and exports. |

Because Designer operates under lower memory and processing limits than the commission engine, a timeout in Designer is a useful signal to investigate and optimize — but it doesn't always mean statement calculation will fail. For smaller configurations, a timeout in Designer often indicates the same logic will struggle at statement scale. For larger or more complex plans, Designer timeouts might occur even when the equivalent statement calculates successfully.

When a statement exceeds its memory or time allocation, two paths are available: contact Salesforce Support to request a resource increase, or optimize the plan logic and data filters. In practice, a resource increase is often the fastest resolution when the issue is discovered close to a payroll run. Optimization addresses the underlying cause and is the recommended follow-up if a resource increase alone doesn't resolve the issue, or as a longer-term strategy to reduce statement resource consumption.

For example, consider that you build a calculated field on the Opportunities object that uses a `sum()` function to aggregate year-to-date annual recurring revenue (ARR) across all closed opportunities for a rep. When you preview a statement in Designer for a single rep with two years of history, the calculation times out. If a timeout happens in Designer, the commission has the same problem — and likely at greater scale — when it processes statements for your entire rep population in a single run. The fix is to optimize the calculation before moving to production: turn off trace on the `sum()` field, encapsulate it as a separate worksheet calculation, or replace the full-history scan with a filtered data range.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_tip.png)

Tip Test complex calculations in Designer before rolling them out to production. Timeouts in Designer are a signal to investigate your logic and data filters, but statement calculation success is the production benchmark. For larger plans, Designer timeouts might persist even when statements calculate correctly.

## Where to Focus Optimization Efforts

Performance improvements in Spiff come from three areas: how data enters the system, how plan logic processes that data, and which fields are configured to appear on the statement page. Addressing all three together produces the best results.

Focus your optimization efforts across these three layers.

- **Data layer.** Optimize data filters, reduce record volumes through upstream filtering (in source systems), and understand the schema and relationships between your objects. See [Optimize Data Filter Performance in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_data_filter_performance.htm&release=264.0.0&type=5 "Well-structured data filters are the single most effective way to improve commission calculation performance in Salesforce Spiff. Apply filters in the right order, limit record volumes early, and avoid patterns that force the commission engine to do unnecessary work.") and [Reduce Commission Engine Load with Upstream Data Changes](https://help.salesforce.com/s/articleView?id=sales.spiff_upstream_data.htm&release=264.0.0&type=5 "Preparing data in Salesforce before it syncs into Spiff reduces the work the commission engine performs. Addressing data structure, type conversions, and crediting logic upstream produces faster, more maintainable commission calculations.").
- **Plan logic layer.** Encapsulate calculations, disable trace where it isn't needed, and use lookup tables and dynamic logic instead of hard-coded values or complex nested formulas. See [Use Encapsulation in Salesforce Spiff Calculations](https://help.salesforce.com/s/articleView?id=sales.spiff_encapsulation.htm&release=264.0.0&type=5 "Encapsulation is isolating a segment of a commission calculation into a separate, named calculated field. This technique reduces memory use, simplifies debugging, improves readability, and makes your configuration easier to maintain as business rules change.") and [Use Lookup Tables and Dynamic Logic in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_dynamic_logic.htm&release=264.0.0&type=5 "Hard-coded values and long chains of if() statements are difficult to maintain and create risk when business rules change. Lookup tables, worksheet calculations, and statement periods give you flexible, dynamic commission logic that adapts to changing inputs without requiring changes to your plan configuration.").
- **Statement page configuration.** Limit fields on the statement page to what reps actively need to see, and remove intermediate calculations and diagnostic fields from the rep-facing view. The commission engine runs every visible field for every statement — even fields that the engine wouldn't otherwise encounter in the calculation path.

## Performance Principles

Keep these guiding principles in mind throughout your implementation.

- Start optimization on day one, and revisit it regularly. Retrofitting performance improvements into an existing configuration is harder than building them in from the start. Plan logic and data volumes change over time, so build performance review into your regular plan maintenance cycle — not just your initial implementation.
- Consolidate and aggregate data before it reaches the engine. Structure your data so that reps work with a meaningful, manageable set of obligations — not hundreds or thousands of individual records. Aggregating and consolidating data upstream, before it syncs into Spiff, reduces complexity for both reps and the commission engine. For specific techniques to control what data syncs into Spiff, see [Optimize Data Filter Performance in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_data_filter_performance.htm&release=264.0.0&type=5 "Well-structured data filters are the single most effective way to improve commission calculation performance in Salesforce Spiff. Apply filters in the right order, limit record volumes early, and avoid patterns that force the commission engine to do unnecessary work.").
- Understand your data volumes over time. A configuration that performs well at launch can degrade as record counts grow. Plan for archival and review projected volumes with your data team.
- Limit statement page fields to what reps need. Every field selected on the statement page is run by the engine for every statement, regardless of whether the calculation path would otherwise reach it. Remove intermediate calculations and internal tracking fields from the rep-facing view.
- Turn on trace only where it serves a purpose. Trace stores data and consumes memory and calculation time. Turn it on for fields that reps need to see on their statements or that Comp Admins require for reporting. Turn it off for intermediate calculations, relationship traversals, and any field that doesn't need to appear in rep views or exports.
- Avoid hard-coded values. Store variable amounts in worksheet fields and use lookup tables so that the logic stays maintainable as business rules change.