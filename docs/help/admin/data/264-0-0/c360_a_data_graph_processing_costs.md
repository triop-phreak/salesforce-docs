---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea330aa1a31594be8cb1596830183bae59bed212e2ed0e099354da6c0039fce7
title: Data Graph Processing Costs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_graph_processing_costs.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_graph_processing_costs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f265c77ac39c9aa21606801fcb6859e4c98072794189d70fe155a89197056d38
description: Match the meter to the work, and lower your cost by reducing the source rows a data graph reads.
products:
  - Data 360
release: "264"
---
# Data Graph Processing Costs

Match the meter to the work, and lower your cost by reducing the source rows a data graph reads.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

A data graph's cost has three parts. Build is the work that writes the JSON when a data graph refreshes. Pipeline is the streaming and real-time processing that keeps it current. Query is the read of the stored JSON by agents and APIs. Each meter is separate, so you can plan for each one on its own. If you're not yet sure which type and refresh mechanism fits your use case, see Choosing Standard or Real-Time.

## Billing by Data Graph Type

What appears in Digital Wallet depends on the type of data graph and how it stays current. The query meter applies to every type on top of the charges shown here.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:40%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45170e80">Data graph type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45170e83">Usage Billed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45170e86">Wallet Behavior</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Data graph type" class="slds-cell-wrap" style="vertical-align:top;" headers="d45170e80 ">Real-Time</td>

            <td data-label="Usage Billed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45170e83 ">
              <p>Real-Time Events and Real-Time Profiles (or the equivalent Data 360 Real-Time
                Pipeline meters) for the overlay.</p>
              <p style="margin-bottom:0;">The background 30-minute lakehouse graph is billed separately: its own batch
                transforms, batch for its daily full rebuild, and a streaming transform for each
                object in the data graph.</p>
            </td>

            <td data-label="Wallet Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d45170e86 ">The overlay monitors to Web SDK, Ingest API, and CRM. If CRM is your only
              real-time input, Standard streaming gives you a similar freshness band and avoids
              the real-time overlay meters.</td>

          </tr>
          <tr class="">
            <td data-label="Data graph type" class="slds-cell-wrap" style="vertical-align:top;" headers="d45170e80 ">Standard, streaming</td>

            <td data-label="Usage Billed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45170e83 ">Streaming Data Transforms (or Data 360 Streaming Pipeline) for the write path.
              Usage follows the change events the data graph processes, and each event counts one
              row per level of depth.</td>

            <td data-label="Wallet Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d45170e86 ">No daily batch full rebuild runs underneath streaming, so the write path is the
              only build meter.</td>

          </tr>
          <tr class="">
            <td data-label="Data graph type" class="slds-cell-wrap" style="vertical-align:top;" headers="d45170e80 ">Standard, incremental (30 minutes or 1 hour)</td>

            <td data-label="Usage Billed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45170e83 ">Streaming transforms for the short-cadence writes, plus batch transforms for
              the required daily full rebuild. The incremental portion is billed on changed rows,
              counted three times on the batch meter and once on the streaming meter. The daily
              full portion is billed on all source rows for Profile-category objects, or within
              the recency window for Engagement-category objects.</td>

            <td data-label="Wallet Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d45170e86 ">Digital Wallet shows streaming usage alongside the daily batch line. The
              streaming line is the incremental portion.</td>

          </tr>
          <tr class="">
            <td data-label="Data graph type" class="slds-cell-wrap" style="vertical-align:top;" headers="d45170e80 ">Standard, full rebuild (4 hours, daily, weekly, or monthly)</td>

            <td data-label="Usage Billed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45170e83 ">Batch Data Transforms (or Data 360 Prep) only. Every scheduled run evaluates
              every participating source row.</td>

            <td data-label="Wallet Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d45170e86 ">One batch meter on a predictable schedule, with no separate streaming-transform
              meter. Build cost follows the source rows processed, not the size of the final
              output.</td>

          </tr>
        </tbody>
      </table>

## Segment Membership

Standard segments are batch and use a full refresh, so a segment membership object is processed as one large change volume each time the segment publishes. Because a segment is fully overwritten, its change data feed is the entire segment membership object. Calculated insights reach the data graph the same way, as the change data feed from the underlying calculated insight objects. You're billed for each data graph that includes the membership object, so add it to the data graphs that need it. A Digital Wallet line labeled "every 4 hours" is often the segment's own publish cadence, not your data graph's schedule.

## Billing for Incremental and Full Rebuild Data Graphs

A 30-minute or 1-hour data graph bills two parts. For the incremental writes, each changed record counts three times on the batch meter, because the run reads the change data feed, queries the data graph, and updates it. The change data feed is consumed on the streaming stack, so it also counts once on the streaming meter. The multiplier of three applies to the batch meter only.

The required daily full rebuild bills the higher of the rows read or the rows written on the batch meter. Profile-category objects are read in full, and Engagement-category objects are read within the recency window. A full rebuild data graph (4 hours, daily, weekly, monthly, or Refresh Now) bills only this full portion and has no incremental component.

## Billing for Streaming Data Graphs

A streaming data graph bills on the change events it processes, and each event's cost follows the shape of the data graph. A change is evaluated at the node where the object sits and at every node on its path up to the primary object, so one change event counts as one processed row per level of depth. For example, a change in an object at depth four, counting the primary object as depth one, counts as four rows processed. Streaming data graphs use the same Streaming Data Transforms and Data 360 Streaming Pipeline meters, so no new credit type appears in Digital Wallet.

## Query Cost

A primary-key lookup of the primary object reads the stored JSON directly, and lookup time doesn't grow with the size of the data graph.

  
| Lookup | Cost | Applied To |
| --- | --- | --- |
| Primary key of the primary object | Lowest cost (recommended) | Standard and Real-time |
| Non-primary key of the primary object, including unified identifiers | Incurs additional cost compared to a primary-key lookup | Standard |
| Live query | Incurs additional cost compared to a non-primary key lookup. | Standard |

## Ways to Lower Your Cost

- Pre-filter your data lake objects before they enter the DMOs that feed the data graph. Fewer rows reach the participating objects, so every run reads fewer rows.
- For Engagement-category objects, narrow the recency time window. It maps to the engagement key on the underlying object, so it reduces the rows read and processed.
- Use graph filters to shape what's stored and returned. They lower storage and query cost. A row must still be read to evaluate a filter, so they don't reduce the build credits.
- Design lookups around the primary key of the primary object.
- On a streaming data graph, place frequently changing objects close to the primary object, because each change event counts one row per level of depth.
- Keep the data graph well filtered. Storage scales with the data materialized in it, so a smaller data graph helps you stay within your storage allocation.