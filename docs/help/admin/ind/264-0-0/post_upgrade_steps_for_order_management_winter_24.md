---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7645af465a3509bb21c64df3acc9268cc5529ee995e917deac15a7d0b0f383f2
title: Post Upgrade Steps for Order Management Winter '24
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/post_upgrade_steps_for_order_management_winter_24.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.post_upgrade_steps_for_order_management_winter_24.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a490ac6ea9771dda51fdcf26580e5db3fe68c8155c9fc9b3da0d162209e6a85
description: Customers upgrading to Industries Order Management must follow some steps to get Order Management working as expected. Except when noted otherwise, these steps are valid for both OM Standard and OM Plus environments.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Post Upgrade Steps for Order Management Winter '24

Customers upgrading to Industries Order Management must follow some steps to get Order Management working as expected. Except when noted otherwise, these steps are valid for both OM Standard and OM Plus environments.

If you are upgrading Order Management Standard from a version of CME earlier than CME Fall '20, then the earliest version of CME to which you should upgrade is CME 109.0.3.900.377.13. See the [Index of CME packages](https://help.salesforce.com/s/articleView?id=ind.comms__salesforce_industries_communications__media__and_energy_package_links.htm&language=en_US) for the package download URL.

Please note that upgrade planning for Order Management requires a discussion between the customer, Engineering, and Services and Support. This conversation determines what package to upgrade to and ensures that all required fixes on the current release are implemented in the target release. ​

## OM Standard Customers

Deactivate the **WorkItemExtractDR** Data Mapper, set its type from **Extract (JSON)** to **Extract**, then reactivate it.

Depending on which version of Order Management you're upgrading from, either delete or activate the **OMStdBundleActivationBackCompatibility** in Custom Settings.

- If you're upgrading the managed package from version 109.1 (Winter 2021) or later: delete the **OMStdBundleActivationBackCompatibility** bundle from the Custom Settings (if it exists).
- If you're upgrading the managed package from any version earlier than 109.1 (Winter 2021): Activate the **OMStdBundleActivationBackCompatibility** bundle in Custom Settings.

For steps on activating or deleting the **OMStdBundleActivationBackCompatibility**, see: [Upgrading OM: Activate or Delete OMStdBundleActivationBackCompatibility](https://help.salesforce.com/s/articleView?id=ind.comms_t_upgrading_omactivate_or_delete_omstdbundleactivationbackcompatibility_240804.htm&language=en_US)

## OM Plus Customers

- From the XOM Administration panel, click **CHECK OM PLUS ENVIRONMENT STATUS**. Doing so checks your OM Plus setup at a high level and displays a report, showing your OM Plus connection as green when the status is OK.
- Sync Omnistudio Data Mappers between Salesforce and OM Plus. To set a specific Data Mapper to sync between Salesforce and OM Plus, check the **OMplus Enabled** checkbox for that Data Mapper. Or, if you're not sure which ones need to be synced, then you can run a script to sync all of them. For more information on these methods, see:
    
    - [Order Management Plus Only: Set Data Mapper to be Synced to OM Plus](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_plus_onlyset_dataraptors_to_be_synced_to_om_plus_239744.htm&language=en_US)
    - [Set All Data Mappers to be Synced](https://help.salesforce.com/s/articleView?id=ind.comms_t_set_all_dataraptors_to_be_synced_239757.htm&language=en_US)
- As a test, submit an order from Salesforce to OM Plus. The test order validates connectivity to all downstream systems (API gateways, ESBs, point connections, and so on), and communication back to Salesforce. Once you have sent a successful test order, the installation is finished.