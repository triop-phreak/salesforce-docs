---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f78021e7137c7049ac3ef1d22e1391b203db237e580db5a144ff4578fa0570f
title: Catalog Services and Pricing Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_claims_catalog_prepare_catalog_prereqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_prepare_catalog_prereqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9eee408b35cfe875239dc214be11663d8022d9dee168103d23b5ca9ee4b9c01
description: Enable settings, turn on related features, and assign permissions before you configure claim submissions in Catalog & Pricing in Public Sector.
products:
  - Public Sector
release: "264"
---
# Catalog Services and Pricing Prerequisites

Enable settings, turn on related features, and assign permissions before you configure claim submissions in Catalog & Pricing in Public Sector.

Decide how your agency identifies services, structures categories, models attributes, and separates standard and negotiated fee schedules. Gather service codes and source data before using an import template.

#### See Also

- [Catalog & Pricing in Public Sector](https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_catalog_services_and_pricing_overview.htm&release=264.0.0&type=5 "Use Catalog &Pricing to define and organize agency services, maintain standard and negotiated rates, and associate services with benefits and providers.")
- [Import Service Catalog Data](https://help.salesforce.com/s/articleView?id=ind.aps_claims_catalog_import_service_catalog_data.htm&release=264.0.0&type=5 "Use Catalog & Pricing templates to import your service catalog data. Import records in dependency order so that referenced records exist before records that depend on them.")
- [Plan Your Product Catalog](https://help.salesforce.com/s/articleView?id=ind.product_catalog_plan_catalog.htm&type=5&language=en_US)

## Assign Permission Sets to Catalog & Pricing Users

Before you begin, complete the steps in [Claims Submission Setup Prerequisites](https://help.salesforce.com/s/articleView?id=ind.aps_claims_submission_prerequisites.htm&release=264.0.0&type=5 "Enable settings, turn on related features, and assign permissions before you configure claim submissions in Public Sector.").

Assign the permission sets that match each user's role.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:42.857142857142854%">
            <col style="width:57.14285714285714%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71802e97">User role</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71802e100">Permission sets to assign</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User role" class="slds-cell-wrap" style="vertical-align:top;" headers="d71802e97 ">Catalog administrators</td>

              <td data-label="Permission sets to assign" class="slds-cell-wrap" style="vertical-align:top;" headers="d71802e100 ">Product Catalog Management Designer</td>

            </tr>
            <tr class="">
              <td data-label="User role" class="slds-cell-wrap" style="vertical-align:top;" headers="d71802e97 ">Catalog managers</td>

              <td data-label="Permission sets to assign" class="slds-cell-wrap" style="vertical-align:top;" headers="d71802e100 ">
                <p>Product Catalog Management Designer</p>
                <p>Advanced CSV Data Import</p>
                <p style="margin-bottom:0;">Data Cloud Architect</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User role" class="slds-cell-wrap" style="vertical-align:top;" headers="d71802e97 ">Customer Community, Customer Community Plus, and Partner users</td>

              <td data-label="Permission sets to assign" class="slds-cell-wrap" style="vertical-align:top;" headers="d71802e100 ">Product Catalog Management Viewer</td>

            </tr>
          </tbody>
        </table>

1. From Setup, enter **Permission Sets** in the Quick Find box and select **Permission Sets**.
2. Select a permission set from the table.
3. Select **Add Assignments**.
4. Select the users who need access, and then select **Assign**.
5. Repeat steps 2–4 for each permission set that applies to the role.