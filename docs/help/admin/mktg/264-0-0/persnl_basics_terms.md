---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ddb15d21135a42365a20af0fb7cc2781ddb45be743ceb96681738d7cdd498d31
title: Terminology in Salesforce Personalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_basics_terms.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_basics_terms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ac58fd25ab545699e8040d1a0f3fe23f5729ead9aaddb6f6a0d9313e415092a
description: To deliver personalized experience across clouds and other channels, Personalization uses a variety of objects, DMOs, and functions across Data 360 and Salesforce apps. Learn the terms that appear throughout the Salesforce Personalization user interface and documentation.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Terminology in Salesforce Personalization

To deliver personalized experience across clouds and other channels, Personalization uses a variety of objects, DMOs, and functions across Data 360 and Salesforce apps. Learn the terms that appear throughout the Salesforce Personalization user interface and documentation.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:28.011204481792717%">
        <col style="width:71.98879551820728%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27556e47">Term</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27556e50">Definition</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d27556e47 ">Calculated Insight (CI)</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d27556e50 ">A tool in <span>Data 360</span> that queries, transforms, and creates
            complex calculations based on stored data.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d27556e47 ">Data Graph</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d27556e50 ">
            <p>A grouping of data created by combining and transforming normalized table data
              from data model objects (DMOs) into new, materialized views. You can make fewer calls,
              and queries respond in near real-time, because the data is precalculated. </p>
            <p style="margin-bottom:0;">You can
              use two data graphs with Salesforce Personalization: profile and item. The profile
              data graph builds a single, unified profile for individuals by identifying and
              linking a user's activities from different channels. The item data graph supports
              recommendations.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d27556e47 ">Data Stream</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d27556e50 ">A data source brought into <span>Data 360</span>. For example, behavioral
            data from a website.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d27556e47 ">Decisioning API</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d27556e50 ">The primary service endpoint used by <span>Salesforce Personalization</span> to
            request and process personalized decisions for your users.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d27556e47 ">Mapping</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d27556e50 ">
            <p>The process of associating data lake objects (DLOs) to data model objects (DMOs)
              after data has been ingested into <span>Data 360</span>.</p>
            <p style="margin-bottom:0;">The number of
              mapped fields and how you map them impacts the availability and complexity of your
              personalization options.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d27556e47 ">
            <span>Personalization point</span>
          </td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d27556e50 ">A <span>personalization point</span> represents a "point" in an
            experience that’s eligible for a personalization decision. A <span>personalization point</span> has a type and response template that
            defines the kind of personalization that you can configure on a decision and which
            personalized content that decision returns.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d27556e47 ">Personalization type</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d27556e50 ">The personalization type identifies the kind of personalized content that you
            want to present, such as a recommendation.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d27556e47 ">
            <span>Personalization content schema</span>
          </td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d27556e50 ">A <span>personalization content schema</span> defines the configuration
            options available to marketers when they’re building a personalization decision. The
            response template also ensures that all decision responses for a given <span>personalization point</span> return data in the same format.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d27556e47 ">Personalization decision</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d27556e50 ">A personalization decision determines who’s eligible to receive a personalization
            response using optional targeting rules. Decisions also determine what content to
            return, for example, a set of product recommendations or a banner image. A <span>personalization point</span> can contain multiple personalization
            decisions targeted at different sets of individuals. You can prioritize decisions so
            that if a person qualifies for more than one, <span>Personalization</span> returns
            only one decision.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d27556e47 ">Personalizer</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d27556e50 ">The personalizer calls an additional service at run time to retrieve the
            information necessary for a complete decision response. For example, if you configure
            a decision to present recommendations, the personalizer calls the recommender service
            configured for that decision. The recommender then retrieves the targeted,
            personalized content for specific individuals.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d27556e47 ">Recommender</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d27556e50 ">A recommender is a type of personalizer that provides targeted product or item
            recommendations. A recommendation is based on machine learning strategies or
            calculated insights and is usable across channels. When creating a recommender, you
            can define it to provide either goal-based recommendations or rule-based
            recommendations.</td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d27556e47 ">Sitemap</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d27556e50 ">
            <p>A JavaScript file that outlines the data capture logic across different pages of
              your website.</p>
            <p style="margin-bottom:0;">The sitemap determines how SDK captures user interactions from your
              website during site navigation.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d27556e47 ">Targeting rule</td>

          <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d27556e50 ">A targeting rule determines who’s eligible to view personalized content provided
            by a decision based on specific data points, such as attributes, related attributes,
            calculated insights, or segment memberships. Using data points defined on the selected
            <span>Data 360</span> profile data graph, you can create a targeting rule on
            any associated <span>personalization point</span> decisions.
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [_Salesforce Help:_ Manage Data Spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&language=en_US)
- [_Salesforce Help:_ Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_graphs.htm&language=en_US)