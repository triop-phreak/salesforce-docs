---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20d69d0b172e9d58aa936a7cb8844beef1877e44be4c0f486c287810d2a8cf41
title: Tracked Object Configuration Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_concept_tracked_objects_config_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_concept_tracked_objects_config_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91a87cbd0a5e67b3972ede46c424c783abb5d2cd2492f98bcfad3ab03eabd71a
description: Understand the configuration limits of your tracked objects to configure the objects correctly.
products:
  - Consumer Goods
release: "264"
---
# Tracked Object Configuration Limits

Understand the configuration limits of your tracked objects to configure the objects correctly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
              <strong>Unlimited</strong> editions with Consumer Goods
              Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
              licenses.
            </p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7050e66">Limitation</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7050e69">Value</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Limitation" class="slds-cell-wrap" style="vertical-align:top;" headers="d7050e66 ">Number of tracked objects that can be stored in a custom setting</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d7050e69 ">
            <p>1000</p>
            <p style="margin-bottom:0;">Includes the tracked objects defined for the parent configuration and the
              modified tracked objects of the child configurations in the hierarchy.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Limitation" class="slds-cell-wrap" style="vertical-align:top;" headers="d7050e66 ">Maximum number of characters allowed in the Where clause of one tracked object</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d7050e69 ">1020</td>

        </tr>
        <tr class="">
          <td data-label="Limitation" class="slds-cell-wrap" style="vertical-align:top;" headers="d7050e66 ">Maximum number of transactional dependent tracked objects that can be inserted in the
            database in one transaction</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d7050e69 ">10</td>

        </tr>
        <tr class="">
          <td data-label="Limitation" class="slds-cell-wrap" style="vertical-align:top;" headers="d7050e66 ">Maximum number of profile mappings that can be stored in a custom setting</td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d7050e69 ">1000</td>

        </tr>
      </tbody>
    </table>