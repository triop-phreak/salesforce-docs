---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 993336882cd2db8fd0786e93929922fddc6d4fd2e05ef4bf40ad81c4a12fa052
title: Create a Claims Product Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_create_prd_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_create_prd_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7f2366d7f77789f4ea3e00fa0221074ade853ee43adc0c7961c661db7160715
description: Define your product offerings in Product Catalog Management with product catalogs. Catalogs enable efficient organization and management of all the products your business sells. You must create at least one product catalog.
products:
  - Insurance
release: "264"
---
# Create a Claims Product Catalog

Define your product offerings in Product Catalog Management with product catalogs. Catalogs enable efficient organization and management of all the products your business sells. You must create at least one product catalog.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d175334e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d175334e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

1. From the Product Catalog Management app's home page, click **Catalogs**.
2. From the catalogs list view page, click **New**.
3. In the New Catalog window, enter these field values:
    1. Enter a name and description for the catalog. For example, Insurance Claims Catalog and Catalog of products for Insurance Claims Management.
    2. Enter a unique catalog code. For example, InsuranceClaims.
        
        The effective start date is the date and time when the catalog becomes available to users. The effective end date is the date and time after which the catalog is no longer available to users.
4. Select an effective start and end date.
5. Select **Service Process** as the type of catalog.
6. Save your changes.