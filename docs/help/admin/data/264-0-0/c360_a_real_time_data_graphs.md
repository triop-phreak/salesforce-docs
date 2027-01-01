---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bab519c7fc0990bbd273a14c8f658a22b4cc739a1349d42b1fd3a058d11fce39
title: Real-Time Data Graphs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_real_time_data_graphs.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_real_time_data_graphs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd72d31cfa7bb7a47c431485e92d11e9768d21c97a552542554875aa58071d7e
description: A real-time data graph gives you the freshest view of a primary record by combining two parts behind one screen. A real-time overlay applies changes in milliseconds, and a background lakehouse graph keeps every other source current.
products:
  - Data 360
release: "264"
---
# Real-Time Data Graphs

A real-time data graph gives you the freshest view of a primary record by combining two parts behind one screen. A real-time overlay applies changes in milliseconds, and a background lakehouse graph keeps every other source current.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d36145e67">User Permission Set
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36145e67 ">To create a real-time data graph:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36145e67 ">
            <p>Permission set: </p>
            <ul>
              <li>Data Cloud Architect</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

## Real-Time Data Graph Components

- Real-time overlay. Updates in milliseconds for three sources: Web SDK, Ingest API, and CRM.
- Background lakehouse graph. Refreshes on a fixed 30-minute cadence and runs a daily full rebuild. It picks up changes from all other sources. The background graph is part of the real-time data graph, so you don't create it separately.

## Real-Time Data Graph Latency

Records from Web SDK, Ingest API, or CRM can appear in the overlay in milliseconds. Data 360 connector latencies still apply.

Records from other sources appear on the next 30-minute background write. When a real-time session is active, the background changes merge into that session.

Real-time data graphs are built around a primary record and its child records (1:1 and 1:N relationships), so every related object attaches on the same fast path.

Refresh Now rebuilds the background graph, and your active real-time session continues as is.

Billing covers the real-time event and profile meters and the background 30-minute lakehouse graph. See [Billing Considerations for Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_graphs.htm&release=264.0.0&type=5 "Use of data graphs impacts the consumption of credits per usage types. A data graph creates a transform at the backend and appears in Digital Wallet under those usage types.").

## Relationships in Real-Time Data Graphs

New and edited real-time data graphs support 1:1 and child (1:N) relationships. The builder blocks a selection that would create a shared lookup. Real-time data graphs that you created before this change can still include a shared lookup for backward compatibility and continue to run. Changes to the parent side of that relationship appear after the data graph is rebuilt or refreshed. Standard data graphs support shared lookups. See [Special Handling of DMO Relationships in Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_dg_n1_restriction.htm&release=264.0.0&type=5 "Data model object (DMO) relationships can affect how data is processed and reflected in data graphs, particularly in real-time data graphs. Review DMO relationship types when designing data graphs to make sure that processing behavior aligns with your expected update patterns.").

## Streaming as an Alternative to Real-Time

If CRM is your only near-real-time source, CRM sends the same change data to standard streaming and to real-time. In that case, a standard data graph with streaming reaches a similar freshness band. Choose real-time when you need the overlay for Web SDK or Ingest API, or when your application uses the real-time session model.

## Manage Real-Time Behavior

- Set consumption limits when you create the data graph. See [Create a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph.htm&release=264.0.0&type=5 "Before creating a data graph in Data 360, decide which existing data model object (DMO) to use as the primary DMO. The primary DMO determines which related objects you can include in the data graph.").
- Configure the record cache and session length. See [Record Caching and User Session Length in Real-Time Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_record_caching_in_rt_data_graphs.htm&release=264.0.0&type=5 "Configure your real-time data graph to manage the number of records held in the cache and user session length.").
- Keep data consistent while the standard graph updates. See [Session Extension in Real-Time Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_sess_ext_data_graphs.htm&release=264.0.0&type=5 "To maintain consistency between a real-time data graph and a standard data graph, session extension preserves your data for a longer period while the standard graph updates.").

- **[Record Caching and User Session Length in Real-Time Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_record_caching_in_rt_data_graphs.htm&release=264.0.0&type=5)**  
    Configure your real-time data graph to manage the number of records held in the cache and user session length.
- **[Session Extension in Real-Time Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_sess_ext_data_graphs.htm&release=264.0.0&type=5)**  
    To maintain consistency between a real-time data graph and a standard data graph, session extension preserves your data for a longer period while the standard graph updates.