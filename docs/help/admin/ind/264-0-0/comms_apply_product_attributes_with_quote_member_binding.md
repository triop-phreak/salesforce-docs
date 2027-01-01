---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e115d27d4ba98f89fa02ebe5bfc5462be3a18d9cd4c1785c86e96a7566b6e14
title: Assign Product Attributes with Quote Member Binding (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_apply_product_attributes_with_quote_member_binding.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_apply_product_attributes_with_quote_member_binding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 175d9148af1dc22a9debc6e4e7e99ff9ace8b0e7943217f7c1565272ccf8d179
description: Use the Quote Member Binding feature to automatically assign quote member field values to product attributes. This functionality streamlines the process of applying unique product attributes for multiple locations or subscribers.
products:
  - Communications
release: "264"
---
# Assign Product Attributes with Quote Member Binding (Managed Package)

Use the Quote Member Binding feature to automatically assign quote member field values to product attributes. This functionality streamlines the process of applying unique product attributes for multiple locations or subscribers.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Here are the key benefits:

- Map member fields to product attributes: Sales representatives can map member fields to product attributes by creating preset mappings, and can apply these mappings to line items when finalizing the product configuration.
- Site-specific or subscriber-specific configurations: Tailor configurations to each site or subscriber's specific needs.
- Assigning unique values: Assign unique values to individual quote line items, tailoring the offer to each customer's specific needs.

1. On the enterprise quote page, go to the Location or Subscriber tab and add details for the quote member.
2. Click **Add Products**.
3. Select the products that you want to add and click **Add to Configuration Cart**.
    
    The Configuration Cart appears. Attributes mapped to the quote member field are shown by the ![Quote Member Binding icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/esm_quote_member_binding.png) icon. The mapped attribute values override the default or manually entered values.
4. Afetr completing the product configurations, click **Add Products** to add products to the quote.
    
    The products are added and displayed in the Summary tab.
    
    Product attribute values are automatically updated based on the binding configuration you've set. After you establish the binding for the Business Internet product by mapping upload and download speed attributes, the system applies the member data values to the corresponding product attributes. For example, if the member data values are 10 Mbps for upload speed and 50 Mbps for download speed, these specific values are updated on their respective product attributes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note If the mapped data fails validation, an error icon appears against the erroneous quote line item in the Summary tab. You must edit these quote line items and fix the errors to be able to create the final order.

#### See Also

- [Set Up Mapping Table for Quote Member Binding with Product Attributes](https://help.salesforce.com/s/articleView?id=ind.comms_configure_quote_member_binding_parent.htm&release=264.0.0&type=5 "Use the Quote Member Binding feature to automatically assign quote member field values to product attributes. This allows you to create site-specific or subscriber-specific configurations, tailoring each offer to meet the unique needs of each customer. You can assign quote member field values to product attributes by using the Business Rules Engine (BRE).")