---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f9320a9c3dc0347f3a2514964d329922806a1bc0075c239d89b201025af3d96
title: KPI Maps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_foundation_kpi_map_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_kpi_map_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d83d41b7f6aa8f8a162e26883878076758392c3191c6ea124026b4fdcfb5ac39
description: KPI maps link Salesforce fields on promotions, tactics, and funds to the KPI values calculated and stored in CG Cloud Processing Service, so those values sync back to your records.
products:
  - Consumer Goods
release: "264"
---
# KPI Maps

KPI maps link Salesforce fields on promotions, tactics, and funds to the KPI values calculated and stored in CG Cloud Processing Service, so those values sync back to your records.

To synchronize promotions, tactics, tactic fund information, calculated fund values, and rate-based funding values between Salesforce and CG Cloud Processing Service (CGPS), create KPI maps. KPI maps are links between the object fields in Salesforce and the KPIs stored in CGPS and are essential to calculate the values of the fields that you define in your records.

For example, configure a KPI map to fill the Total Volume field in a promotion with the Total Volume KPI value whenever the promotion is saved.

TPM shows, calculates, and stores measures in CGPS. KPI information isn’t directly available in Salesforce objects. To use the standard Salesforce platform capabilities, such as Lightning reports and dashboards, Audit Trail (Field Tracking), and workflows, some KPIs are stored redundantly on Salesforce after a successful calculation and writeback in the CGPS.

You can configure KPI maps for these objects:

- Promotion
- Tactic
- Tactic Fund
- Fund
- Rate-Based Funding

Promotion KPIs aren’t available on Salesforce objects at the product level or period level. Lightning reports and dashboards report only on Promotion and Tactic Total Level KPIs. For more granular reporting, use real-time reporting.

- **[Create KPI Maps](https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_create_kpi_map.htm&release=264.0.0&type=5)**  
    Use KPI maps to link a field in Salesforce with the KPIs stored in CG Cloud Processing Service. Store a KPI value in a promotion or a tactic object field by defining the mapping between the KPI definition and the field.
- **[Create a Field to Store a KPI Value](https://help.salesforce.com/s/articleView?id=ind.tpm_howto_mapkpi_create_attributes_for_storage.htm&release=264.0.0&type=5)**  
    Create a custom number field on an object such as Advanced Promotion, Tactic, or Rate-Based Funding, then map a KPI definition to it to store the KPI's value.
- **[Translate KPI Labels in Promotion and Tactic Objects](https://help.salesforce.com/s/articleView?id=ind.tpm_task_changing_the_labels_of_existing_kpis_in_promotion_and_tactic_objects.htm&release=264.0.0&type=5)**  
    Change the labels for the KPIs that are used for the ROI and Spend charts in the Promotions and Tactics objects.