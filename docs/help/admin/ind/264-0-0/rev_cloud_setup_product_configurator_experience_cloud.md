---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 603908c40c7d670bfd007341186740e8853bf9dbc4e87f0cef8a0f35e37de2b7
title: Product Configurator Implementation Requirements for Experience Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_cloud_setup_product_configurator_experience_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_cloud_setup_product_configurator_experience_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f789c8f01c7842ab70a5a11b6101006d866d8ded8422ad6a63d7ae900f2d4205
description: To enable Product Configurator for customers and partners, assign the permissions and permission sets and enable read access to the objects and fields that are required for Experience Cloud users.
products:
  - Revenue Cloud
release: "264"
---
# Product Configurator Implementation Requirements for Experience Cloud

To enable Product Configurator for customers and partners, assign the permissions and permission sets and enable read access to the objects and fields that are required for Experience Cloud users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions of <span>Revenue Cloud</span> where Product Configurator is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79568e70">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79568e70 ">To use Product Configurator:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79568e70 ">Product Configurator permission set</td>

        </tr>
      </tbody>
    </table>

- To enable the Product Configurator permission for an Experience Cloud user, create a custom permission set and add the Product Configurator permission to it, then assign the customer permission set to the user.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note You can't assign the Product Configurator permission set directly to an Experience Cloud user.
- To give Experience Cloud users access to Quote Line Item, Revenue Transaction Error Log, and other objects required for using Product Configurator, assign Experience Cloud users the Create Orders from Quotes for \[license name\] permission set and the Price and Tax Calculations on Quotes for \[license name\] permission set for the relevant Experience Cloud license, such as the Partner Community License, the Customer Community Plus License, or other.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note Product Configurator supports both the Partner Community and Partner Community Login license variants.
- To give Experience Cloud users access to all child records and related object records for a given product, complete the steps in [Record Sharing in Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_record_sharing_in_product_catalog_management.htm&release=264.0.0&type=5 "Set up record sharing and grant all runtime users of Product Catalog Management read access to all child records and related object records for a given product.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note If an object's [external organization-wide default is set to Private](https://help.salesforce.com/s/articleView?id=platform.security_owd_external_setting.htm&language=en_US), object read access alone isn't sufficient. Experience Cloud users can access only the records shared with them, so [create sharing rules](https://help.salesforce.com/s/articleView?id=platform.security_sharing_rules_create.htm&language=en_US) to grant record-level read access to that object's records..
- Enable read access to the Application Usage Assignments object and to the Period Boundary and Subscription Term fields on the Order Product object.
- If Constraint Rules Engine is enabled, enable read access to the ConstraintEngineNodeStatus custom field on the Quote Line Item, Order Product (OrderItem), and Asset Action Source objects. See [Create Custom Field and Define Apex Triggers](https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_constraint_engine_prerequisites.htm&release=264.0.0&type=5 "Create the necessary custom fields and define Apex triggers on the Quote Line Item and Order Product (OrderItem) objects.").