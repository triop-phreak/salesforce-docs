---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9b24ebe114aef060454a38ae2ffe82b19207c8e5f7b40b18a869e5fa646ec53
title: Salesforce Personalization Data Model Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_basics_dmos.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_basics_dmos.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 405759434d88685bc8e2a1eff7194ce3958f09cec966279e11a43db66cdb6109
description: The Salesforce Personalization data model subject area includes multiple data model objects (DMOs) that store personalization decision activities.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Salesforce Personalization Data Model Objects

The Salesforce Personalization data model subject area includes multiple data model objects (DMOs) that store personalization decision activities.

Salesforce Personalization pipeline DMOs include design time and runtime objects. These pipeline objects accumulate runtime data specific to the personalization request process. They define where personalizations appear, eligibility for receiving personalized content, and how to present content to users or site visitors.

 
| Pipeline DMO | Description |
| --- | --- |
| Personalization Point DMO | Gathers the information for generating and presenting personalized content. This information includes eligibility, content decisions, and presentation. |
| Personalization Decision DMO | Enables decisioning to determine eligibility and present personalized content. |
| Personalization Content Schema DMO | Defines options for decision configuration and presentation and how each decision response appears. |
| Personalizer DMO | Determines whether to call an additional service at run time to retrieve the information for a complete decision response, for example, calling a recommender service to retrieve targeted, personalized content. |
| Personalization Log DMO | Gathers pipeline operational and attribution data associated with a personalized engagement. |

Personalization attribution DMOs record the attributed data for a personalization point and the content or items recommended. This data is essential to understanding how effective personalized content is on a customer’s behavior and purchases. For example, in a commerce implementation, engagement can be attributed to clicks, orders, or revenue directly associated with a specific personalization point or with specific personalized content presented to an individual.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:28.49002849002849%">
        <col style="width:71.5099715099715%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19380e131">Attribution DMO</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19380e134">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Attribution DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d19380e131 "><span>Personalization Point</span> First Touch View-Based
            Attribution DMO</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19380e134 ">
            <p dir="ltr">Determines attribution based on first touch engagement with a <span>personalization point</span>. </p>
            <p dir="ltr">The first touch mechanism attributes business key performance indicators
              to the initial individual engagement when multiple engagements qualify.</p>
            <p style="margin-bottom:0;" dir="ltr">Multiple qualifying engagements are resolved by assigning the first
              engagement 100% of the value. For example, if an individual purchases a product that
              was recommended three different times from a <span>personalization point</span>, within the attribution window, the
              first engagement (view or impression) receives 100% of the value for that purchase.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Attribution DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d19380e131 ">Personalization Content First Touch View-Based Attribution DMO</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19380e134 ">
            <p dir="ltr">Determines attribution based on first touch engagement with content
              presented during a personalized experience. </p>
            <p dir="ltr">The first touch mechanism attributes business key performance indicators
              to the initial individual engagement when multiple engagements qualify.</p>
            <p style="margin-bottom:0;" dir="ltr">Multiple qualifying engagements are resolved by assigning the first
              engagement 100% of the value. For example, if an individual purchases a recommended
              product that they viewed multiple times within the attribution window, the first
              engagement (view or impression) receives 100% of the value for that purchase. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Attribution DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d19380e131 "><span>Personalization Point</span> Last Touch View-Based
            Attribution DMO</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19380e134 ">
            <p dir="ltr">Determines attribution based on last touch engagement with a <span>personalization point</span>. </p>
            <p dir="ltr">The last touch mechanism attributes business key performance indicators
              to the final individual engagement when multiple engagements qualify.</p>
            <p style="margin-bottom:0;" dir="ltr">Multiple qualifying engagements are resolved by assigning the last
              engagement 100% of the value. For example, if an individual purchases a product that
              was recommended three different times from a <span>personalization point</span>, within the attribution window, the
              last engagement (view or impression) receives 100% of the value for that purchase.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Attribution DMO" class="slds-cell-wrap" style="vertical-align:top;" headers="d19380e131 ">Personalization Content Last Touch View-Based Attribution DMO</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d19380e134 ">
            <p dir="ltr">Determines attribution based on last touch engagement with content
              presented during a personalized experience. </p>
            <p dir="ltr">The last touch mechanism attributes business key performance indicators
              to the final individual engagement when multiple engagements qualify.</p>
            <p style="margin-bottom:0;" dir="ltr">Multiple qualifying engagements are resolved by assigning the last
              engagement 100% of the value. For example, if an individual purchases a recommended
              product that they viewed multiple times within the attribution window, the last
              engagement (view or impression) receives 100% of the value for that purchase.</p>
          </td>

        </tr>
      </tbody>
    </table>

Experiment DMOs record the metadata and performance of personalization experiments. This data provides insights about the personalization strategies that are most effective and drive desired business outcomes.

 
| EXPERIMENT DMO | Description |
| --- | --- |
| Experiment DMO | Defines the core metadata of an experiment, such as its name, description, state, start and stop times, and primary metrics. |
| Experiment Cohort DMO | Defines the metadata of different cohorts within an experiment, including control and treatment groups, their allocation weights, and associated personalization details. |
| Experimentation Log DMO | Gathers data from individual personalization experiment events. |
| Experimentation Summary DMO | Captures the aggregated summary of your experiments. This DMO includes key metrics, participant counts, and statistical analysis results for overall experiment performance. |
| Experimentation Daily Summary DMO | Captures the daily aggregated summary of your experiments, offering a day-by-day view of performance metrics and participant engagement. |

The Batch Personalization output DMO records the output created for a batch personalization. This data provides information about the decisions created against a segment and personalization point. The DMO output can then be send to other systems, such as Marketing Cloud Engagement, using Data 360 DMO Activations.

 
| BATCH PERSONALIZATION DMO | Description |
| --- | --- |
| Batch Personalization Output DMO | Captures the decisions created for a batch personalization. |

#### See Also

- [Personalization Data Model Objects](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/data-model-object-reference.html)
- [How Salesforce Personalization Works](https://help.salesforce.com/s/articleView?id=mktg.persnl_basics_how_it_works.htm&release=264.0.0&type=5 "Salesforce Personalization uses Data 360 to isolate, organize, and prepare data for use as personalized content. Data 360 data spaces provide logical partitions to organize the data for profile unification, calculated insights, and marketing.")