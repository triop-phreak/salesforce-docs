---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc449e14524b4b0d3fa9a8339335ae30ee1cf4337c5aedf166f67744c2ea9653
title: Product Custom Fields in a B2B Commerce Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_search_behavior_custom.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_search_behavior_custom.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e7f8ba60d149abb792f18f3632ef039a36b161942b2245c530631758d34c77e
description: Custom fields have characteristics that affect whether you can control the field’s searchable, facetable, displayable, and sortable behavior.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Product Custom Fields in a B2B Commerce Store

Custom fields have characteristics that affect whether you can control the field’s searchable, facetable, displayable, and sortable behavior.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Before you use product custom fields, review these characteristics.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" id="d53847e73">Custom Product Field Name</th>
            <th scope="colgroup" class="slds-cell-wrap" colspan="4" style="vertical-align:top;" id="d53847e76">Controllable Behavior</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53847e82">Searchable</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53847e85">Facetable</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53847e88">Displayable</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53847e91">Sortable</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Searchable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e73 ">Formula</td>

            <td data-label="Facetable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e82 ">&nbsp;</td>

            <td data-label="Displayable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e85 ">&nbsp;</td>

            <td data-label="Sortable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e88 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e91 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Searchable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e73 ">Lookup Relationship</td>

            <td data-label="Facetable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e82 ">&nbsp;</td>

            <td data-label="Displayable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e85 ">&nbsp;</td>

            <td data-label="Sortable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e88 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e91 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Searchable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e73 ">External Lookup Relationship</td>

            <td data-label="Facetable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e82 ">&nbsp;</td>

            <td data-label="Displayable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e85 ">&nbsp;</td>

            <td data-label="Sortable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e88 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e91 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Searchable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e73 ">Checkbox</td>

            <td data-label="Facetable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e82 ">&nbsp;</td>

            <td data-label="Displayable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e85 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td data-label="Sortable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e88 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e91 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Searchable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e73 ">Currency</td>

            <td data-label="Facetable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e82 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td data-label="Displayable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e85 ">&nbsp;</td>

            <td data-label="Sortable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e88 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e91 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e73 ">Date</td>

            <td data-label="Facetable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e82 ">&nbsp;</td>

            <td data-label="Displayable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e85 ">&nbsp;</td>

            <td data-label="Sortable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e88 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e91 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e73 ">Date/Time</td>

            <td data-label="Facetable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e82 ">&nbsp;</td>

            <td data-label="Displayable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e85 ">&nbsp;</td>

            <td data-label="Sortable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e88 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e91 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e73 ">Email</td>

            <td data-label="Facetable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e82 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td data-label="Displayable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e85 ">&nbsp;</td>

            <td data-label="Sortable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e88 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e91 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e73 ">Number</td>

            <td data-label="Facetable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e82 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td data-label="Displayable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e85 ">&nbsp;</td>

            <td data-label="Sortable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e88 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e91 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e73 ">Percent</td>

            <td data-label="Facetable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e82 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td data-label="Displayable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e85 ">&nbsp;</td>

            <td data-label="Sortable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e88 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e91 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e73 ">Phone</td>

            <td data-label="Facetable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e82 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td data-label="Displayable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e85 ">&nbsp;</td>

            <td data-label="Sortable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e88 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e91 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e73 ">Picklist</td>

            <td data-label="Facetable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e82 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td data-label="Displayable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e85 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td data-label="Sortable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e88 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e91 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e73 ">Picklist (Multi-Select)</td>

            <td data-label="Facetable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e82 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td data-label="Displayable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e85 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td data-label="Sortable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e88 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e91 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e73 ">Rich Text Area</td>

            <td data-label="Facetable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e82 ">&nbsp;</td>

            <td data-label="Displayable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e85 ">&nbsp;</td>

            <td data-label="Sortable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e88 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e91 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Searchable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e73 ">Text</td>

            <td data-label="Facetable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e82 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td data-label="Displayable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e85 ">&nbsp;</td>

            <td data-label="Sortable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e88 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e91 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e73 ">Text Area</td>

            <td data-label="Facetable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e82 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td data-label="Displayable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e85 ">&nbsp;</td>

            <td data-label="Sortable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e88 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e91 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Searchable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e73 ">Text Area (Long)</td>

            <td data-label="Facetable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e82 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td data-label="Displayable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e85 ">&nbsp;</td>

            <td data-label="Sortable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e88 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e91 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Searchable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e73 ">Time</td>

            <td data-label="Facetable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e82 ">&nbsp;</td>

            <td data-label="Displayable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e85 ">&nbsp;</td>

            <td data-label="Sortable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e88 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e91 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Searchable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e73 ">URL</td>

            <td data-label="Facetable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e82 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td data-label="Displayable" class="slds-cell-wrap" style="vertical-align:top;" headers="d53847e76 d53847e85 ">&nbsp;</td>

            <td data-label="Sortable" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e88 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

            <td class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d53847e76 d53847e91 ">
              <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/resources-global/_corporate/images/checkmark.png" alt="check mark"></div>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [How Behaviors Are Controlled](https://help.salesforce.com/s/articleView?id=commerce.comm_search_behavior_how.htm&release=264.0.0&type=5 "Each product in your B2B Commerce store is a record of the Product2 object. Use the Product2 object fields to control the behavior of sort, search, facet, and display. All Product2 standard fields are available to all products in your store. If you add custom fields to the Product2 object, those fields are also available to all store products.")
- [Controlling Standard Product Fields for Search in a B2B Commerce Store](https://help.salesforce.com/s/articleView?id=commerce.comm_search_behavior_standard.htm&release=264.0.0&type=5 "Product and product category standard fields have characteristics that affect whether you can control a field’s searchable, facetable, displayable, and sortable behavior. You can use these characteristics to make it easier for customers to discover products when they search your store.")
- [Update the Commerce Search Index](https://help.salesforce.com/s/articleView?id=commerce.comm_search_index_build.htm&release=264.0.0&type=5 "Update your search index so that changes to your products appear on your search and category pages. You can manually update the index or turn on automatic system updates.")