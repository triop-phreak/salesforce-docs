---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33b2893f2db85f7b34ecff407f69004107466e9e8a74b6d077a5b8ebfe5f917a
title: Create Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_attributes_604671.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_attributes_604671.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 467c44b7b10a58e94d6fe0625f0d7424496b4ada4572fedba4ca9f017d2c42ec
description: Product attributes define coverages, insured items, and other parts of insurance products and health plans. They correspond to anything that's important to quoting, rating, and writing an insurance policy.
products:
  - Insurance
release: "264"
---
# Create Attributes

Product attributes define coverages, insured items, and other parts of insurance products and health plans. They correspond to anything that's important to quoting, rating, and writing an insurance policy.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Looking to create a power attribute such as a limit, deductible, copay, coinsurance, or out-of-pocket max? See [Create Power Attributes](https://help.salesforce.com/s/articleView?id=ind.insurance_create_power_attributes_604759.htm&release=264.0.0&type=5 "Use power attributes to track limits, deductibles, copays, coinsurance, and out of pocket maximums. Create power attributes the same way you create regular attributes, in the same attribute categories, and then complete some extra configuration steps.").

1. Go to the Vlocity Attribute Categories page.
2. Click the name of the attribute category you want to add attributes to.
3. On the bottom of the left pane, click **\+ Add New Attribute**.
4. Enter a **Name** for this attribute.
5. Enter a **Code** for this attribute.
    
    Make the code short but descriptive. This code appears in other places in Vlocity and it's useful to be able to read the code and understand the purpose of the attribute.
6. Leave **Active** checked unless you want this attribute to be inactive.
7. Leave **Filterable** checked to let services and templates use this attribute to filter insurance products and health plans for rating and display.
    
    If you deselect this option, this attribute won't be usable to filter plans. To learn more about how Vlocity uses filterable attributes, see [Attribute Filtering](https://help.salesforce.com/s/articleView?id=ind.insurance_attribute_filtering_604731.htm&release=264.0.0&type=5 "When you create an attribute, you select whether or not it is filterable. This choice impacts how the attribute can be found and used by other parts of Vlocity.").
8. Leave **Configurable** checked to let users configure the attribute when and where it's time to use it.
9. Enter a **Display Sequence** to specify where this attribute will appear in lists of attributes displayed.
    
    To learn how Vlocity uses display sequence numbers for attributes and attribute categories, see [Attribute Sequencing](https://help.salesforce.com/s/articleView?id=ind.insurance_attribute_sequencing_604739.htm&release=264.0.0&type=5 "You add Display Sequence numbers to both attribute categories and attributes. Vlocity uses these sequence numbers to order the display attribute categories and attributes. Vlocity displays the first attribute category starting with the lowest display sequence number, then all the attributes in the first attribute category. Then it displays the second attribute category in the sequence, with all its attributes.").
    
    Each attribute within one attribute category must have a unique **Display Sequence** number.
10. Select an **Attribute Group Type** for this attribute, if this attribute will be used for group insurance products such as health, dental, vision, or group life.
    
    To learn more about attribute groups, see [Attribute Grouping](https://help.salesforce.com/s/articleView?id=ind.insurance_attribute_grouping_604747.htm&release=264.0.0&type=5 "Group Types are used for attributes that become part of group insurance products.").
11. Click **Save**.
    
    The following settings and actions don't apply to product attributes, so you can leave them alone:
    
    - **Cloneable**
    - **Private**
    - **Add New Assignment Rule**
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)
    
    Tip
    
    Prevent APEX CPU timeout errors from occurring when you update or delete attributes on a coverage spec that's shared across several products. Add PushAttributeInBatchMode to the **Insurance Configuration Setup** custom setting and define it as true. See [Attribute Updates in Batch Mode](https://help.salesforce.com/s/articleView?id=ind.insurance_attribute_updates_in_batch.htm&release=264.0.0&type=5 "Prevent APEX CPU timeout errors from occurring when you update or delete attributes on a coverage spec that's shared across several products. Add PushAttributeInBatchMode to the Insurance Configuration Setup custom setting and define it as true.").

- **[Attribute Filtering](https://help.salesforce.com/s/articleView?id=ind.insurance_attribute_filtering_604731.htm&release=264.0.0&type=5)**  
    When you create an attribute, you select whether or not it is filterable. This choice impacts how the attribute can be found and used by other parts of Vlocity.
- **[Attribute Sequencing](https://help.salesforce.com/s/articleView?id=ind.insurance_attribute_sequencing_604739.htm&release=264.0.0&type=5)**  
    You add Display Sequence numbers to both attribute categories and attributes. Vlocity uses these sequence numbers to order the display attribute categories and attributes. Vlocity displays the first attribute category starting with the lowest display sequence number, then all the attributes in the first attribute category. Then it displays the second attribute category in the sequence, with all its attributes.
- **[Attribute Grouping](https://help.salesforce.com/s/articleView?id=ind.insurance_attribute_grouping_604747.htm&release=264.0.0&type=5)**  
    Group Types are used for attributes that become part of group insurance products.
- **[Attribute Updates in Batch Mode](https://help.salesforce.com/s/articleView?id=ind.insurance_attribute_updates_in_batch.htm&release=264.0.0&type=5)**  
    Prevent APEX CPU timeout errors from occurring when you update or delete attributes on a coverage spec that's shared across several products. Add PushAttributeInBatchMode to the **Insurance Configuration Setup** custom setting and define it as true.