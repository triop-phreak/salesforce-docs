---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 349031cd809f8cbd963ef94fc3fc3692860d7f0a91d4b6c8c6e93b91eced34d3
title: Troubleshoot the Deployment for Industries CPQ in LWC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_troubleshoot_the_deployment_for_industries_cpq_in_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_troubleshoot_the_deployment_for_industries_cpq_in_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee2d8ef8ec92fef68c0459c7e8d85a1dd5acb3c259b6d8e84dc300ced5e20e27
description: If Flexipages fail to migrate after redeploying, update the publish options for the Flexcard mentioned in the error message.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Troubleshoot the Deployment for Industries CPQ in LWC

If Flexipages fail to migrate after redeploying, update the publish options for the Flexcard mentioned in the error message.

- In the OmniStudio Flexcards app, open the active version of the failing Flexcard
    
    ![Select an active FlexCard.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_lwc_install_flexcard_list.png)
- From the Flexcard menu, click **Publish Options**.
- Select all the publish options in the Targets section and save.
- Deploy the flexipages again

Sometimes an error comes when the dependent card isn’t migrated. Migrate again with the missing dependency to fix this issue.

Additionally, errors sometimes appear when the datapack is malformed. Copy the correct artifact again to fix this issue.

When deploying the `cpqProductConfigureTotalBar` Flexcard, you sometimes see the following error:

![LWC Activation Error - Missing Module.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/product_configure_total_bar_error.png)

This error occurs because the `cpqProductConfigureTotalBar` Flexcard and `cpqCartConfigurator` OmniScript are interdependent on each other. The Flexcard and IDX tool sometimes doesn't resolve this error during migration. Decouple the interdependence between the two to fix this issue.

- In the OmniStudio Flexcards app, open the active version of **cpqGlobalHeaderContainer**.
- Click **New Version**.
- Click the **Setup** tab.
- Under the event listeners section, click **\+ Add New**. The Listener Properties page appears.
- For Event Type, select Pubsub.
- For Channel Name, enter cpq\_{recordId}.
- For Event Name, enter cpq\_addtocart\_response.
- In the Actions section, select the following parameters:
    - Action Type: **Flyout**
    - Flyout Type: **OmniScripts**
    - Flyout: **CPQ/cartConfigurator/Multi-Language**
- In the Attributes section, click **\+ Add New** and specify the attribute for it:
    - Key: ContextId.
    - Value: {recordId}
- For the Channel Name, enter close\_configurator\_modal
- Click **Save**.
- Click **Activate**.
- Navigate back to the OmniStudio Flexcards app and search for cpqProductConfigureTotalBar.
- Open the latest version of Flexcard.
- Click **New Version**.
- Click the **Setup** tab.
- In the event listener section, delete the entry for **cpq\_{recordId}:cpq\_addtocart\_response**.
- Click **Activate**.

Once you login to the Org and open the Industries CPQ application. When you open any order and click **Configure** to view the attributes then you might see this error: Failed to get generated module for forceGenerated:flexCard\_CPQAttributeConfigFieldsfilters\_\_\_salesforce\_\_\_1\_\_\_false: Unknown ExceptionFailed to compile Generated Module: markup://forceGenerated:flexCard\_CPQAttributeConfigFieldsfilters\_\_\_salesforce\_\_\_1\_\_\_false\_gen. Go ahead and deploy these components from the Org Setup:

- cpqAttributeConfigFieldsfilters
- cpqConfigureCartChildProducts

This issue stems from a performance-optimization limitation in Flexcards regarding multilevel data binding. When data is passed down more than two levels from a parent, the Flexcard will not rerender if an attribute is updated back to its original value.

In this specific edge case, updating a text block such as from Test to Test1, triggers a rule that attempts to revert the attribute to its initial value which is Test. Flexcards skip the re-rendering process when a rule updates an attribute back to its original parent value. This performance optimization prevents the UI from displaying the change in these specific edge cases. For more details see, [Add a Reload Action to a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_reload_action_to_a_flexcard.htm&type=5&language=en_US)