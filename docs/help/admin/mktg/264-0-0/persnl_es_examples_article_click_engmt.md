---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc644dad9c3208df5b362481544d7cfbed63cfe8e51a173f954f4482d63bdf98
title: "Example: Knowledge Article Click"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_es_examples_article_click_engmt.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_es_examples_article_click_engmt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52e83f42e4c63fe74b869424a807722cea752bac3a2c7d42b1d7d005243b5933
description: This engagement signal monitors for and tracks knowledge article click engagement by individuals. Configuring this engagement signal creates a default article click count metric.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Example: Knowledge Article Click

This engagement signal monitors for and tracks knowledge article click engagement by individuals. Configuring this engagement signal creates a default article click count metric.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13058e38">Configuration Sequence</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13058e41">Parameter</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13058e44">Setting</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Configuration Sequence" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d13058e38 ">Record Properties</td>

          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d13058e41 ">Data Space</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d13058e44 ">default</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d13058e41 ">Engagement DMO</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d13058e44 ">Knowledge Article Engagement</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d13058e41 ">Name</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d13058e44 ">Article Click</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d13058e41 ">API Name</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d13058e44 ">ArticleClick</td>

        </tr>
        <tr class="">
          <td data-label="Configuration Sequence" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d13058e38 ">Field Parameters</td>

          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d13058e41 ">User Identifier</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d13058e44 ">Knowledge Article Engagement &gt; Individual</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d13058e41 ">Item Identifier (Optional)</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d13058e44 ">Knowledge Article Engagement &gt; Knowledge Article Version Id</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d13058e41 ">Timestamp Identifier</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d13058e44 ">Knowledge Article Engagement &gt; Created Date</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d13058e41 ">Unique Engagement Identifier</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d13058e44 ">Knowledge Article Engagement &gt; Knowledge Article Engagement Id</td>

        </tr>
        <tr class="">
          <td data-label="Configuration Sequence" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d13058e38 ">Filter</td>

          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d13058e41 ">Condition</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d13058e44 ">All Conditions Are Met</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d13058e41 ">Filter Resource</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d13058e44 ">Knowledge Article Engagement &gt; Engagement Channel Action</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d13058e41 ">Operator</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d13058e44 ">Is Equal To</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d13058e41 ">Value</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d13058e44 ">catalog-object-click-start</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Example Engagement Signals](https://help.salesforce.com/s/articleView?id=mktg.persnl_es_examples.htm&release=264.0.0&type=5 "Salesforce Personalization provides several standard engagement DMOs that you can use when creating engagement signals. Use these examples to recreate engagement signals to track individual and account-level engagement with your personalizations, or use them to familiarize yourself with how to construct your own engagement signals.")
- [Configure an Engagement Signal](https://help.salesforce.com/s/articleView?id=mktg.persnl_engagement_signals_configure.htm&release=264.0.0&type=5 "Engagement signals are configured using a primary engagement data model object (DMO). You then use mapped DMO fields to identify and track individual and account-level engagements.")