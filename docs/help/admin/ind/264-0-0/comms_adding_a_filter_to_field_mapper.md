---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8fbfc772b15b2afe788861b9be5a2e6452c4abc5ae4a066f7e5c2cc3ba259ca
title: Adding a Filter to Field Mapper
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_adding_a_filter_to_field_mapper.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_adding_a_filter_to_field_mapper.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e87e424b98b8879f487636e1c8124b38de07f17c5e0189f56dbc462f43b0480d
description: You can filter or limit source fields based on the configured conditions.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Adding a Filter to Field Mapper

You can filter or limit source fields based on the configured conditions.

Filters are inclusive and the conditions can be defined in a formula expression. If a formula is not indicated, the filters will be joined through an and statement.

To add a filter to Field Mapper:

1. Go to the Field Mapper tab.
2. Select the **Source Object** and **Destination Object**—for example, **OpportunityLineItem**, **OrderItem**, **Asset**, or **QuoteLineItem**.
3. Click the Filters List tab.
4. Click **Add**.
5. From the first picklist, select the field by which to filter.
6. From the second picklist, select the operator.
7. In the field, enter the field value.
8. Repeat steps 4 through 7 for all filter fields.
9. Click **Save**.
    
    **Example**
    
    For example, the following image shows the filters to map fields from an opportunity to a quote if `Status ≠ "active" and SLA = "Low"`.
    
    ![Source Object is set to Opportunity Share<OpportunityShare>. Destination Object is set to Quote Line Item<QuoteLineItem>. The first filter is Provisioning Status<vlocity\_cmt\_\_ProvisioningStatus\_\_c> ≠ active. The second filter is SLA<vlocity\_cmt\_\_ServiceDate\_\_c> = Low.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_fieldmapper_filters.jpg)