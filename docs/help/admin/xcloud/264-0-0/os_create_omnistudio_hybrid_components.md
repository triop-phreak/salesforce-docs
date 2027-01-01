---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93a0c4840c43e889b650161f2e7907b8c57a375d24e436a8b163afe95a292370
title: Create Components Using Omnistudio Hybrid
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_omnistudio_hybrid_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_omnistudio_hybrid_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2db2fad2b087aed11a945598d5355ae439d414ae42ab4ac208d4e5e8cdc214ad
description: Select the Managed Using Standard Designer option when creating Omnistudio components to build new components in the standard designer while you continue managing legacy components in the managed package designer.
products:
  - Omnistudio
release: "264"
---
# Create Components Using Omnistudio Hybrid

Select the Managed Using Standard Designer option when creating Omnistudio components to build new components in the standard designer while you continue managing legacy components in the managed package designer.

Before creating components, make sure that the **Managed Package Designer** setting is enabled in **Omnistudio Settings** in Setup.

When you create a component and select the **Managed Using Standard Designer** checkbox, the system locks the component to the standard designer. You can't open or configure such components in the managed package designer. This ensures implementation stability as you transition individual components to the standard designer.

1. From the App Launcher, open **Omnistudio Flexcards** or **Omnistudio Omniscripts** and create a component.
2. In the creation dialog, select the **Managed Using Standard Designer** checkbox.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note The **Managed Using Standard Designer** checkbox is available only when creating new components, such as Omniscripts, Flexcards, Data Mappers, or Integration Procedures.
3. Save your changes.

The list view page in the managed package designer shows the **Managed Using Standard Designer** column, which indicates whether a component was created in the managed package or the standard designer. If this column is enabled, the component was created using the standard designer.

How you locate and open components depends on your data model:

Standard data models

One list view is available in the App Launcher.

Custom data models

Two distinct list views are available in the App Launcher. The hierarchy list view contains managed package items. The standard list view contains components managed using the standard designer. For example, OmniStudio FlexCards (managed package) and Omnistudio Flexcards (standard).

To open components built on standard data models:

1. From the App Launcher, find and select **Omnistudio Flexcards**, **Omnistudio Omniscripts**, **Omnistudio Integration Procedures**, or **Omnistudio Data Mappers**.
2. On the list view page, locate your component.
3. Verify that the **Managed Using Standard Designer** column is selected for the component. If selected, the component was created using the standard designer.
4. Click the component name to open it in the standard designer.

On custom data models, access the relevant list view from the App Launcher to manage your components.