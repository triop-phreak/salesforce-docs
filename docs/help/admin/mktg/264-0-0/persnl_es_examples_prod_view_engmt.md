---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80dc08bd1bf62be4d1a6a4b0682e264d86d4c27541355627ffb74343412ba7e4
title: "Example: Product View"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_es_examples_prod_view_engmt.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_es_examples_prod_view_engmt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0f3594089a31d1d1eb5977318a6d90d3d17b3718408550dbdfde2da9eb49a07
description: This engagement signal monitors for and tracks catalog product (object) views by individuals. Configuring this engagement signal creates a default view count metric.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Example: Product View

This engagement signal monitors for and tracks catalog product (object) views by individuals. Configuring this engagement signal creates a default view count metric.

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32485e41">Configuration Sequence</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32485e44">Parameter</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32485e47">Setting</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Configuration Sequence" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d32485e41 ">Record Properties</td>

          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d32485e44 ">Data Space</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d32485e47 ">default</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d32485e44 ">Engagement DMO</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d32485e47 ">Product Browse Engagement</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d32485e44 ">Name</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d32485e47 ">Product View</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d32485e44 ">API Name</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d32485e47 ">ProductView</td>

        </tr>
        <tr class="">
          <td data-label="Configuration Sequence" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d32485e41 ">Field Parameters</td>

          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d32485e44 ">User Identifier</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d32485e47 ">Product Browse Engagement &gt; Individual</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d32485e44 ">Item Identifier (Optional)</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d32485e47 ">Product Browse Engagement &gt; Product SKU</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d32485e44 ">Timestamp Identifier</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d32485e47 ">Product Browse Engagement &gt; Engagement Date Time</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d32485e44 ">Unique Engagement Identifier</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d32485e47 ">Product Browse Engagement &gt; Product Browse Engagement Id</td>

        </tr>
        <tr class="">
          <td data-label="Configuration Sequence" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d32485e41 ">Filter</td>

          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d32485e44 ">Condition</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d32485e47 ">All Conditions Are Met</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d32485e44 ">Filter Resource</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d32485e47 ">Product Browse Engagement &gt; Engagement Channel Action</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d32485e44 ">Operator</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d32485e47 ">Is Equal To</td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d32485e44 ">Value</td>

          <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d32485e47 ">catalog-object-view-start</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Example Engagement Signals](https://help.salesforce.com/s/articleView?id=mktg.persnl_es_examples.htm&release=264.0.0&type=5 "Salesforce Personalization provides several standard engagement DMOs that you can use when creating engagement signals. Use these examples to recreate engagement signals to track individual and account-level engagement with your personalizations, or use them to familiarize yourself with how to construct your own engagement signals.")
- [Configure an Engagement Signal](https://help.salesforce.com/s/articleView?id=mktg.persnl_engagement_signals_configure.htm&release=264.0.0&type=5 "Engagement signals are configured using a primary engagement data model object (DMO). You then use mapped DMO fields to identify and track individual and account-level engagements.")