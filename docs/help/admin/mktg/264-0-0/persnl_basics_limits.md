---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e2956345a9d5187992245ddb432d4ef054857bdde17856be055139948d8fb25
title: Limits for Salesforce Personalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_basics_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_basics_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16f2c73ffc0f49bca9f1ab908c373accc7715e925d8b6e17daba7137795395be
description: Learn about Salesforce Personalization limits.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Limits for Salesforce Personalization

Learn about Salesforce Personalization limits.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8664e41">Personalization Function</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8664e44">Category</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8664e47">Feature</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8664e50">Value</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Personalization Function" class="slds-cell-wrap" rowspan="12" style="vertical-align:top;" headers="d8664e41 ">Recommenders</td>

          <td data-label="Category" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d8664e44 ">Resources</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">
            <p>Total number of recommenders per Salesforce org (across all data spaces). </p>
            <p style="margin-bottom:0;">This
              limit includes any objective-based recommenders associated with any add-on licenses
              (Salesforce Personalization Card, MCA, or MCE+).</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">10</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of objective-based recommenders with the Salesforce
            Personalization Card</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">1</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of supported objective-based recommenders with Marketing Cloud
            Advanced (MCA) or Marketing Cloud Engagement + (MCE+)</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">3</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Full recommender data refresh frequency</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">Daily</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of recommendation requests per minute per tenant</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">60000</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d8664e44 ">Recommendations</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of recommendations to return</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">24</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of recommender objectives you can configure per org</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">10</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d8664e44 ">Filters</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of filter conditions for an include or exclude filter</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">25</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of item data graph calculated insight values (dimensions +
            measures) considered for recommendation</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">Top 500 values</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of filter values from the profile data graph considered per filter
            condition</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">500</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of values considered from a DMO when performing filter
            comparisons</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">500</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of direct related objects to the root DMO per item data
            graph</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">20</td>

        </tr>
        <tr class="">
          <td data-label="Personalization Function" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d8664e41 ">Personalization Path Flow Elements</td>

          <td data-label="Category" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d8664e44 ">Licenses or Add-Ons</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum for MCA or MCE+</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">3</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Salesforce Personalization Card</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">N/A</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Salesforce Personalization - all variations (MCP+, etc)</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">N/A</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum with Agentforce for Marketing - Starter (MCA or MCE+ Add-on)</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">50</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum with Agentforce for Marketing (MCA or MCE+ Add-on)</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">300</td>

        </tr>
        <tr class="">
          <td data-label="Personalization Function" class="slds-cell-wrap" rowspan="11" style="vertical-align:top;" headers="d8664e41 ">Engagement</td>

          <td data-label="Category" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d8664e44 ">Engagement Signals</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of engagement signals used for model training per objective-based
            recommender</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">25</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of engagement signals per org</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">100</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of engagement signals per data space</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">100</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of engagement signal filters per engagement signal</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">10</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of related DMOs per engagement signal</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">1</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Number of referenced field levels allowed when referencing an engagement signal
            in a data graph</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">
            <p>3</p>
            <p style="margin-bottom:0;">For example, DMO (unified individual) &gt; field level 1 (individual) &gt; field
              level 2 (product browse engagement) &gt; field level 3 (sales order product
              engagement)</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d8664e44 ">Engagement Signal Metrics and Compound Metrics</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of engagement signal metrics per org</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">100</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of engagement signal compound metrics per org</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">100</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of engagement signal metrics per data space</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">100</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of engagement signal compound metrics per data space</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">100</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of engagement signal metrics per engagement signal</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">10</td>

        </tr>
        <tr class="">
          <td data-label="Personalization Function" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d8664e41 ">Attributions</td>

          <td data-label="Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d8664e44 ">Resources</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of attribution models per org (across all data spaces; including
            active and inactive models)</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">20</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of attribution models per data space</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">10</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e44 ">Stages</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of stages per attribution configuration</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">4</td>

        </tr>
        <tr class="">
          <td data-label="Category" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d8664e44 ">Engagement Signals and Metrics</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Number of engagement signals per attribution stage</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">1</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of engagement signal metrics per attribution configuration</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">5</td>

        </tr>
        <tr class="">
          <td data-label="Personalization Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e41 ">Batch Personalizations</td>

          <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e44 ">Resources</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of active batch personalization jobs per Salesforce org</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">20</td>

        </tr>
        <tr class="">
          <td data-label="Personalization Function" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d8664e41 ">Personalization Points</td>

          <td data-label="Category" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d8664e44 ">Personalization Decisions</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of decisions per personalization point</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">25</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of targeting conditions per decision or experiment</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">50</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e47 ">Maximum number of merge fields across personalization attribute fields per
            decision</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d8664e50 ">10</td>

        </tr>
      </tbody>
    </table>