---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c1849308a4f714247a988faa326cf215884ce88ebd484e8b042396fd5600b40
title: Create Claim Product Classifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_prd_classifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_prd_classifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a81dc03f5e22d9ce39d159d40d324da3dee657fb1d0e39d920ab41bb30f89bf9
description: A product classification is a template that you use to create products with similar characteristics. Product classifications are the primary tool for assigning attributes to products.
products:
  - Insurance
release: "264"
---
# Create Claim Product Classifications

A product classification is a template that you use to create products with similar characteristics. Product classifications are the primary tool for assigning attributes to products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d201860e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d201860e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

1. From the Product Catalog Management app's home page, click **Product Classifications**.
2. On the Product Classifications list view page, click **New**.
3. In the New Product Classification window, enter these field values:
    1. Enter a product classification name and code. For example, Auto Claim Root Class and AutoClaimRootClass.
    2. Select the status as **Active**.
    3. Click **Save & New**.
4. Repeat Step 3 to create the other product classifications. The details are:
    
    | product classification name | code | status |
    | --- | --- | --- |
    | Involved Injury Class | InvolvedInjuryClass | Active |
    | Damaged Property Class | DamagedPropertyClass | Active |