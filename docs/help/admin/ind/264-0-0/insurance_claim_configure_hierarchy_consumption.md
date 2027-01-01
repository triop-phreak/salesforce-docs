---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42e79b0f67d6a706619e3e74420a78e13326fe84f6ebd289db89bdf2fd914586
title: Configure Hierarchical Limit Processing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_configure_hierarchy_consumption.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_configure_hierarchy_consumption.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4aaebdf8775d5956b79993322df5def1a2a9d67e85401bb7c4d2a1e73da139f
description: Configure hierarchical limit processing for a root product so that a claim payment on a child coverage complies with and consumes parent and higher-level limits in the coverage hierarchy. To turn on hierarchical limit processing, create a record for the root product in the InsPlcyLimitConsumptionRule Tooling API object.
products:
  - Insurance
release: "264"
---
# Configure Hierarchical Limit Processing

Configure hierarchical limit processing for a root product so that a claim payment on a child coverage complies with and consumes parent and higher-level limits in the coverage hierarchy. To turn on hierarchical limit processing, create a record for the root product in the InsPlcyLimitConsumptionRule Tooling API object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d266185e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d266185e60 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

Before you start, make sure that the coverage hierarchy in the root product has parent-child relationships between coverages.

You configure hierarchical limit processing independently for each root product, and different root products can have different settings. For example, you can configure hierarchical limit processing for a Medical Insurance product by creating an InsPlcyLimitConsumptionRule record. However, if you don't create an InsPlcyLimitConsumptionRule record for an Auto Insurance product, the default limit processing applies to the product: a claim payment for a child coverage consumes limits for that coverage and the root coverage.

1. To create an InsPlcyLimitConsumptionRule record for a root product, define a POST request for the /sobjects/InsPlcyLimitConsumptionRule resource.
    
    Use this URL for the resource: `https://domain.my.salesforce.com/services/data/vXX.X/tooling/sobjects/InsPlcyLimitConsumptionRule/`
    
    In the URL, domain is your org’s My Domain login URL and vXX.X is the API version number.
2. In the request body, provide these fields:
    
    | Field | Description |
    | --- | --- |
    | DeveloperName | A unique identifier for this configuration record. For example, "Commercial\_Property\_Root\_Rule." |
    | MasterLabel | A descriptive label for the record. For example, "Commercial Property Root Consumption Rule." |
    | PolicyProductId | The ID of the root product to configure hierarchical limit processing for. |
    | IsConsumptionEnabled | Set to `true` to turn on hierarchical limit rollup. |
3. Send the POST request.
    
    A successful response returns the ID of the new consumption rule record.