---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d5e7153f03866b65df4ab16c7e9d2fe1045bc587bded81fcb2f858d0bf39361
title: Search for Beds Across Healthcare Facilities in Crisis Support Center Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_use_crisis_center_bed_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_use_crisis_center_bed_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d25fe0e042659dfdc9102c32afbae66ba54a6b4066dc07332f0a4a3c7461bd52
description: Use the Bed Search component to search for beds across healthcare facilities based on parameters such as provider name, facility name, specialty, bed type, distance, and services. Select up to 50 records from the bed search result and generate a shareable PDF report.
products:
  - Health
release: "264"
---
# Search for Beds Across Healthcare Facilities in Crisis Support Center Management

Use the Bed Search component to search for beds across healthcare facilities based on parameters such as provider name, facility name, specialty, bed type, distance, and services. Select up to 50 records from the bed search result and generate a shareable PDF report.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Bed Search component on a case record page, search for beds using at least one of these fields.
    - Provider Name
    - Facility Name
    - Specialty
    - Bed Type
    - Services
2. If applicable, specify the bed type and services.
    
    Bed type refers to the bed type code of the facility bed. Services refer to the associated care programs and products.
3. Click **Search**.
4. Share results as needed:
    1. To copy and share a single result, click ![Copy button icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/bi_dashboards_copy_icon.png).
    2. To share multiple results, select up to 50 records, then click ![Action dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/action_dropdown.png) and select **Copy Selected Records**.
    3. To generate a report, click ![Action dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/action_dropdown.png), and select **Generate Report**. Find the report in Files and in the Attachments related list on the relevant case record.