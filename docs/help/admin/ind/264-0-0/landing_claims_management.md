---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77f1ad9b037adcc72665077600d1c9c5c5bcb59346484d874d7b2359e7a787da
title: Claims Management (Managed Package Feature)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/landing_claims_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.landing_claims_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b17783d09447172d23635f3ffa907b65a17e7d094f5c18d24eee3128b532f03c
description: The claims data model makes externally sourced claims data available as external objects, so users can answer queries from providers and members without using multiple screens or applications. The Claims data model uses external objects, allowing Salesforce to connect to the claims source system only as needed, via OData callouts.
products:
  - Health
release: "264"
---
# Claims Management (Managed Package Feature)

The claims data model makes externally sourced claims data available as external objects, so users can answer queries from providers and members without using multiple screens or applications. The Claims data model uses external objects, allowing Salesforce to connect to the claims source system only as needed, via OData callouts.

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

The Claims data model is provided as part of an unmanaged package that includes the Claims external objects as well as supporting tabs, page layouts, and list views. Note that you cannot install this unmanaged package unless you are still using the Health Cloud managed package, which is no longer available for new Health Cloud customers since June 2024.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Get the Salesforce Connect license via [OData 2.0 or 4.0 Adapter](https://help.salesforce.com/s/articleView?id=platform.odata_adapter_about.htm&type=5&language=en_US). A Salesforce Connect license is required to use external objects.

1. **[Install the Claims Data Model (Managed Package Feature)](https://help.salesforce.com/s/articleView?id=ind.admin_unmanaged_package_claims.htm&release=264.0.0&type=5)**  
    The Health Cloud claims functionality is delivered as an unmanaged package containing a set of external objects that you customize to fit your organization's specific requirements. Note that you cannot install this unmanaged package unless you are still using the Health Cloud managed package, which is no longer available for new Health Cloud customers since June 2024.
2. **[Connect to Claims Data (Managed Package Feature)](https://help.salesforce.com/s/articleView?id=ind.admin_set_up_claims_data.htm&release=264.0.0&type=5)**  
    Set up the connection to your source system so that Health Cloud can pull your organization's claims data into Salesforce external objects.
3. **[Map Claims Data to Your Source System (Managed Package Feature)](https://help.salesforce.com/s/articleView?id=ind.admin_map_claims_data.htm&release=264.0.0&type=5)**  
    Customize your external objects so that the right claims data from your source system shows up in Health Cloud.
4. **[Display Claims Data (Managed Package Feature)](https://help.salesforce.com/s/articleView?id=ind.admin_view_claims_data.htm&release=264.0.0&type=5)**  
    Enable users to see claims, claim diagnoses, and claim providers by setting tab visibility for claims and related objects.