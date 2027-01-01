---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a292b23dceab8284bcc14b4fca1d8f4368f5fc9b26a7140452576ae3d506d93
title: Base URL Structure and Namespaces
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_base_url_structure_and_namespaces_663649.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_base_url_structure_and_namespaces_663649.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba821e42546967ec79ff78c8206aeae7a329edfdaffc6c8e934017bc7c746b66
description: All URLs in Vlocity Omnichannel Web APIs are relative to https://instance.salesforce.com/services/apexrest/namespace/
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Base URL Structure and Namespaces

All URLs in Vlocity Omnichannel Web APIs are relative to https://instance.salesforce.com/services/apexrest/namespace/

- {instance} identifies the Salesforce instance that hosts your Salesforce organization (org).
- {namespace} identifies the Vlocity app package.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60218e50">
            <p style="margin-bottom:0;">Package</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60218e56">
            <p style="margin-bottom:0;">Namespace</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60218e62">
            <p style="margin-bottom:0;">Base URL</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d60218e50 ">
            <p style="margin-bottom:0;">Communications</p>
          </td>

          <td data-label="Namespace" class="slds-cell-wrap" style="vertical-align:top;" headers="d60218e56 ">
            <p style="margin-bottom:0;">vlocity_cmt</p>
          </td>

          <td data-label="Base URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d60218e62 ">
            <p style="margin-bottom:0;">https://{instance}.salesforce.com/services/apexrest/vlocity_cmt/</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d60218e50 ">
            <p style="margin-bottom:0;">
              Vlocity Health
            </p>
          </td>

          <td data-label="Namespace" class="slds-cell-wrap" style="vertical-align:top;" headers="d60218e56 ">
            <p style="margin-bottom:0;">vlocity_ins</p>
          </td>

          <td data-label="Base URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d60218e62 ">
            <p style="margin-bottom:0;">https://{instance}.salesforce.com/services/apexrest/vlocity_ins/</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d60218e50 ">
            <p style="margin-bottom:0;">Insurance</p>
          </td>

          <td data-label="Namespace" class="slds-cell-wrap" style="vertical-align:top;" headers="d60218e56 ">
            <p style="margin-bottom:0;">vlocity_ins</p>
          </td>

          <td data-label="Base URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d60218e62 ">
            <p style="margin-bottom:0;">https://{instance}.salesforce.com/services/apexrest/vlocity_ins/</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Package" class="slds-cell-wrap" style="vertical-align:top;" headers="d60218e50 ">
            <p style="margin-bottom:0;">Government</p>
          </td>

          <td data-label="Namespace" class="slds-cell-wrap" style="vertical-align:top;" headers="d60218e56 ">
            <p style="margin-bottom:0;">vlocity_ps</p>
          </td>

          <td data-label="Base URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d60218e62 ">
            <p style="margin-bottom:0;">https://{instance}.salesforce.com/services/apexrest/vlocity_ps/</p>
          </td>

        </tr>
      </tbody>
    </table>