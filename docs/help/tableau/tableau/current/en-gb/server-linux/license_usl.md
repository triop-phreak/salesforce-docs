---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2477dc0ad9e5856f533815ba9b8e91f5fd9d106caa81c99c3cb39241f4449658
title: Updatable Subscription Licensing
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/license_usl.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/license_usl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ede5799d53648e26f6e70c5529d2d1f5c3b645d90061aa9c6ff5b0cfa88f65ff
description: Use Updatable Subscription Licensing (USL) to manage Tableau Server with a single key.
---
[Skip to main content](#main-content)

# Updateable Subscription Licensing (USL)

Updatable Subscription Licensing simplifies the requirements of licence management for Tableau Server by eliminating the need to manage multiple separate product keys for various product types, capacities or subscription periods.

## Understanding the Basics of USL

With USL, all licensed features and attributes of your Tableau deployment (its “licence entitlement”) are provisioned as a single unified product key.

Additionally, USL consolidates the delivery of subsequent licence renewals, add-ons and entitlement changes into updates which are made to that single, updatable product key over time, so it consistently reflects the complete licence entitlement for its designated deployment.

You can think of each update like adding a layer of new attributes to your existing product key; these layered updates each have a unique corresponding activation ID. When you sync your Server installation with Tableau's licensing service (by activating or refreshing your product key), the latest activation ID is pulled down to your local Server installation in order to reflect your deployment's updated licence entitlement.

The process required to pull down your product key's latest activation ID differs depending on your deployment's internet connectivity.

## Activating USL in Online or Connected Environments

In online or connected environments, the USL product key used to activate and unlock the licence entitlement for your deployment remains constant over time.

- By activating or refreshing the original USL product key (reflected as the “key name” in the Tableau Customer Portal), a connected environment will automatically pull down the latest current activation ID available for your licence entitlement, facilitated by the live communication with Tableau’s hosted licensing services.
- For Server installations configured to use Tableau’s Authorisation to Run (ATR) licensing service, these updates are downloaded silently in the background during periodic Server check-ins with the ATR service.

## Activating USL in Offline or Disconnected Environments

In offline or disconnected environments, there’s no direct communication between Server and Tableau’s hosted licensing services, so the USL product key can’t be used to automatically retrieve new activation ID updates.

- Instead, administrators must directly activate the latest activation ID through Tableau's offline activation process to reflect updates to the deployment's licence entitlement.
- After a new activation ID is added to your licence entitlement, no prior activation ID can be used for activation; they become functionally obsolete.
- For this purpose, the latest current activation ID is always reflected in the Tableau Customer Portal as the “Offline Activation ID” visible in the licence detail view for your USL product key.
- Because new activation IDs are generated for any update to your licence entitlement, the offline activation ID will change repeatedly over time.

> [!IMPORTANT]
> 
> Offline activation of Tableau requires that customers use the most current offline activation ID to activate any new installation of the Software.

### Managing licence entitlement updates in offline environments

Given the requirement to leverage the most-current offline activation ID when activating your USL product key in a disconnected environment, it's important to get your current offline activation ID from the Tableau Customer Portal before attempting to activate any new or existing installation of Tableau Server. This may not match the one you last used.

Salesforce's provisioning systems periodically synchronise to ensure complete and accurate fulfilment, and this can generate a new offline activation ID for your licence entitlement unrelated to any specific purchase or subscription renewal. Be sure to check the Customer Portal _before_ any change to the active licensing in your deployment, including prior to deploying any new installations of Server software, to confirm the current offline activation ID and ensure successful activation.

The following are some key points related to the offline activation ID life cycle:

- Successful activation _always requires_
    
    1. Deactivation of the earlier offline activation ID, and
    2. Activation of the current offline activation ID.
    
    For Server installations configured to use ATR (offline), deactivation of the earlier offline activation ID is handled automatically.
- The issuance of a new offline activation ID _prevents new_ activations using any prior offline activation ID.
    
    For this reason, be sure to consult the Customer Portal before any licensing update in your deployment.
- A new offline activation ID _won't impact_ any Server environment where you have previously activated your USL product key.
    
    - These installations won't reflect your updated licence entitlement until the new offline activation ID is directly applied.

### USL Offline Activation Instructions

**Note**: When using ATR and activating a USL licence for Tableau Server, you can use either the Product **Key Name** or the **Offline Activation ID**. We recommend using the Key Name because you do not need to determine the Offline Activation ID.

To activate USL in an offline or disconnected environment:

1. Identify the current product key or offline activation ID for your Tableau Server deployment.
    
    You can find the offline activation ID in the Tableau Customer Portal by navigating to the Licences pane and clicking on your USL product key to open the Licence Details view. The 20-digit string is labeled "Offline Activation ID". For further detail, see the Knowledge Base article [Find the Correct Key to Offline Activate on Tableau Server](https://kb.tableau.com/articles/HowTo/Find-the-Correct-Key-to-Offline-Activate-on-Tableau-Server?lang=en-gb)
2. Activate the product key or offline activation ID on Tableau Server, depending on your activation method.
    
    Follow the steps to activate Tableau Server offline (applicable to both USL and pre-USL product keys) in [Activate Tableau Server Offline](https://help.tableau.com/current/server-linux/en-gb/activate_off.htm).

### USL offline licence entitlement updates

The steps required for changes in your licence entitlement in an offline environment depend on your method of activation (ATR or legacy FNO) and your Tableau Server version.

- ATR _and_ version 2023.1.0 or higher:
    
    Offline activation for licence changes with ATR is not supported. Licences must be removed locally from the Tableau Server installation, and support must manually deactivate the licence. For more information, [see Tableau Server 2023.1+: Offline Licence Deactivation with ATR Not Available](https://help.salesforce.com/s/articleView?id=001534333&type=1) knowledge article.
- Legacy FNO activation _or_ any version before 2023.1.0:
    
    1. Obtain current offline activation ID from the Customer Portal
    2. Stop Tableau Server:
        
        tsm stop
    3. Initiate an offline deactivation of the existing, activated key on Server. This offline activation ID is now obsolete in your environment. The offline deactivation creates a return request file. Save this file. You need it for a future step.
    4. Initiate an offline activation request for the new offline activation ID. This generates an activation request. Save this file for the next step.
    5. Transfer both the return request file and the activation request files to a computer that has internet access.
    6. Navigate to the [Offline Activation page](https://www.tableau.com/en-gb/support/activation) and initiate two requests in this order:
        
        1. Upload the return request file and download the response file; save and continue.
        2. Upload the activation request file and download the response file; save and continue.
    7. Transfer both the return response file and the activation response file to the disconnected Tableau Server computer.
    8. Apply the return response file.
    9. Apply the activate response file.
    10. Start Tableau Server:
        
        tsm start