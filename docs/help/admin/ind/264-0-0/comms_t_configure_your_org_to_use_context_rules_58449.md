---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 366249e84a2afe497d04f269c427ca160f513652aa0f1a558088615389667c72
title: Configure Your Org to Use Context Rules in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_configure_your_org_to_use_context_rules_58449.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_configure_your_org_to_use_context_rules_58449.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 389c0eca085373aeaa2b3e264ff0c59ea62c78e46568b836f789080831b1f624
description: Before you can use location-based pricing, you must configure your org to use context rules.
products:
  - Communications
release: "264"
---
# Configure Your Org to Use Context Rules in Enterprise Sales Management (Managed Package)

Before you can use location-based pricing, you must configure your org to use context rules.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note Context rules in Enterprise Sales Management consider the account and quote member context, but they do not support specific quote fields yet.

1. Verify if context rules are enabled:
    1. Go to the App Launcher and enter CMT.
    2. Under Items, click **Vlocity CMT Administration**.
    3. Under Custom Settings, click **CPQ Configuration Setup**.
    4. In Search, enter ContextRules.
    5. For **̌̌ContextRulesEnabled**, ensure that the Setup Value is **True**. If required, edit the value to update it, then click **Save**.
2. Verify if `B2BCmexEnterprisePPForQuoteMemberQLIs` is set to false. This ensures that pricing plan steps aren't run while migrating quote line items from the working cart to Enterprise cart.
    1. Go to the App Launcher and enter CMT.
    2. Under Items, click **Vlocity CMT Administration**.
    3. Under Custom Settings, click **CPQ Configuration Setup**.
    4. In Search, enter B2BCmexEnterprisePPForQuoteMemberQLIs.
    5. Verify that it is set to false. If required, edit the value to update it and click **Save**.
3. Verify if the cache is enabled:
    1. Go to the App Launcher and enter CMT.
    2. Under Items, click **Vlocity CMT Administration**.
    3. Under Custom Settings, click **CPQ Configuration Setup**.
    4. In Search, enter CacheEnabled.
    5. For **̌̌CacheEnabled**, ensure that the Setup Value is **True**. If required, edit the value to update it, then click **Save**.
4. Set the trial storage allocation for the CPQ Partition:
    1. In **Quick Find**, enter Platform and click **Platform Cache**.
    2. In the list of platform cache partitions, for CPQPartition, click **Edit**.
    3. Under Session Cache Allocation, in the **Trial** field, enter 5.
    4. Under Org Cache Allocation, in the **Trial** field, enter 5.
5. Activate the `CtxRulesProductsOpenImplementation` interface implementation:
    1. Go to the App Launcher and enter Interface.
    2. Under Items, click **Interface Implementations**.
    3. In Search, enter product and click **ProductAvailabilityOpenInterface**.
    4. Under the list of Interface Implementation Details, for **CtxRulesProductsOpenImplementation**, in the overflow menu, click **Edit**.
    5. Select **Active** and **Save**.
6. Add the B2BCmexEligibilityMatrixName configuration if it's not already added:
    1. From the App Launcher, find and select **Vlocity CMT Administration**.
    2. Click **CPQ Configuration Setup**.
    3. Click **Add**.
    4. Enter B2BCmexEligibilityMatrixName as the name, and ProductEligibilityMatrix as the setup value.
        
        B2BCmexEligibilityMatrixName is the Industries CPQ configuration that uses ProductEligibilityMatrix.
    5. Save your changes.
7. Configure the working cart to copy fields from Enterprise Sales Management to the working cart:
    
    For Classic Enterprise Sales Management:
    
    1. From the App Launcher, find and select **Vlocity Cards**.
    2. In the Layouts and Cards section, **b2bSampleAppCard**.
    3. Click **b2bItemsList** variable. This variable has two fields:
        
        **FieldsToCopy**: It contains all the fields that can be fetched from the Enterprise Sales Management cart and copied to the working cart during its creation. If you want to apply a rule that considers a specific field from the Enterprise Sales Management quote, add that field to this list. This ensures the field is copied to the working cart, allowing the rule to be applied.
        
        **DefaultFieldValues**: It contains default values for the working cart used during its creation.
    
    For For Guided Journey:
    
    1. From the App Launcher, find and select **Omnistudio Integration Procedures**.
    2. Select **ESMGuidedGetConfigData** from the list.
    3. Click **Config Data**.
    4. Locate and edit the **ItemList** element. This element has two fields:
        
        **FieldsToCopy**: It contains all the fields that can be fetched from the Enterprise Sales Management cart and copied to the working cart during its creation. If you want to apply a rule that considers a specific field from the Enterprise Sales Management quote, add that field to this list. This ensures the field is copied to the working cart, allowing the rule to be applied.
        
        **DefaultFieldValues**: It contains default values for the working cart used during its creation.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note Make sure that a particular field is available in only one of the variables at a time. For example, **vlocity\_cmt\_OriginatingChannel** shouldn’t have a default value in the **DefaultFieldValues and FieldsToCopy** fields.

[Modify Integration Procedures for Location-Based Pricing](https://help.salesforce.com/s/articleView?id=ind.comms_t_modify_integration_procedures_for_location_based_pricing_58583.htm&release=264.0.0&type=5 "To use location-based pricing, you must modify the AddQMQGToWC OmniStudio integration procedures.")