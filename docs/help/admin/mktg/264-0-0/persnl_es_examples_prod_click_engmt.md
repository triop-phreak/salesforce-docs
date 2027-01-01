---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c17693a9156680da5da4275b35990a548573c848bf09945c4270ec0d24f07c9
title: "Example: Product Click"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_es_examples_prod_click_engmt.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_es_examples_prod_click_engmt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6165b5a47286baf9bbbc9811d43f1945db16ee8ab0670302e06476d1f2278eb3
description: This engagement signal monitors for and tracks catalog product (object) click engagement by individuals. Configuring this engagement signal creates a default click count metric.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Example: Product Click

This engagement signal monitors for and tracks catalog product (object) click engagement by individuals. Configuring this engagement signal creates a default click count metric.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_important.png)

Important The settings provided in this example reflect those in the recommended Salesforce Interactions SDK setup configuration.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22551e41">Configuration Sequence</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22551e44">Parameter</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22551e47">Setting</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Configuration Sequence" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d22551e41 ">Record Properties</td>

          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d22551e44 ">Data Space</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22551e47 ">default</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d22551e44 ">Engagement DMO</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22551e47 ">Product Browse Engagement</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d22551e44 ">Name</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22551e47 ">Product Click</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d22551e44 ">API Name</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22551e47 ">ProductClick</td>

        </tr>
        <tr class="">
          <td data-label="Configuration Sequence" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d22551e41 ">Field Parameters</td>

          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d22551e44 ">User Identifier</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22551e47 ">Product Browse Engagement &gt; Individual</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d22551e44 ">Item Identifier (Optional)</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22551e47 ">Product Browse Engagement &gt; Product SKU</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d22551e44 ">Timestamp Identifier</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22551e47 ">Product Browse Engagement &gt; Engagement Date Time</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d22551e44 ">Unique Engagement Identifier</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22551e47 ">Product Browse Engagement &gt; Product Browse Engagement Id</td>

        </tr>
        <tr class="">
          <td data-label="Configuration Sequence" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d22551e41 ">Filter</td>

          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d22551e44 ">Condition</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22551e47 ">All Conditions Are Met</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d22551e44 ">Filter Resource</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22551e47 ">Product Browse Engagement &gt; Engagement Channel Action</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d22551e44 ">Operator</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22551e47 ">Is Equal To</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d22551e44 ">Value</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22551e47 ">catalog-object-click</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Example Engagement Signals](https://help.salesforce.com/s/articleView?id=mktg.persnl_es_examples.htm&release=264.0.0&type=5 "Salesforce Personalization provides several standard engagement DMOs that you can use when creating engagement signals. Use these examples to recreate engagement signals to track individual and account-level engagement with your personalizations, or use them to familiarize yourself with how to construct your own engagement signals.")
- [Configure an Engagement Signal](https://help.salesforce.com/s/articleView?id=mktg.persnl_engagement_signals_configure.htm&release=264.0.0&type=5 "Engagement signals are configured using a primary engagement data model object (DMO). You then use mapped DMO fields to identify and track individual and account-level engagements.")