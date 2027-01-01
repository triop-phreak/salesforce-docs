---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 142f1532d4b5b2d9ec716cf590c9dfed0e5c137e732d20a673faf1922f0eb480
title: Map Data from an LWC Omniscript to an Embedded Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_map_data_from_an_lwc_omniscript_to_an_embedded_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_map_data_from_an_lwc_omniscript_to_an_embedded_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60abb4b56ae113ac9ecee579947f208e7386eaf3b80c6749d1779b1df801a519
description: For the managed package runtime, after embedding a Flexcard inside an LWC Omniscript, map records from the Omniscript to data fields in the Flexcard. For example, populate a list of Flexcards from an array in an Omniscript. In this scenario, the Flexcard uses data from the Omniscript instead of its own data source.
products:
  - Omnistudio
release: "264"
---
# Map Data from an LWC Omniscript to an Embedded Flexcard (Managed Package)

For the managed package runtime, after embedding a Flexcard inside an LWC Omniscript, map records from the Omniscript to data fields in the Flexcard. For example, populate a list of Flexcards from an array in an Omniscript. In this scenario, the Flexcard uses data from the Omniscript instead of its own data source.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

The data fields on the LWC Omniscript must exist in the Flexcard even if the values are empty. For example, if your Omniscript data JSON has Id, Name, Email, and Phone fields, these field names must exist even if the value of Email or any other fields are empty in the data source of the embedded Flexcard.

1. In your org, go to the Flexcards tab and click a version of a Flexcard to open the Flexcard Designer. Or, create a new Flexcard.
2. In the Setup panel, select and configure the data source with data fields you want the Omniscript to map.
    
    For example, if your data source is an Omnistudio Data Mapper that gets a list of Accounts, confirm that the Data Mapper Output fields selected include the fields that your Omniscript data JSON maps to. If your Omniscript data JSON has a Name field, so should the Output from the Data Mapper, and so on.
3. Click **Save & Fetch**.
4. From the Build panel, add elements such as Fields, Datatables, and so on onto the canvas.
5. In the Setup panel, check **Omniscript Support**.
6. Click **Activate**.
7. Embed your Flexcard in an LWC Omniscript with the Custom LWC element in the LWC Omniscript Designer.
8. In the **Custom Lightning Web Component Properties** section of the Properties panel, add parent-data as the **Property Name**, and set the **Property Source** value to true.
9. Click **\+ Add New Property**.
10. Enter records as the **Property Name**, and in the **Property Source** field, enter the object in the data JSON that lists records that map to the records in your Flexcard. Enter the object as a merge field using Omniscript merge field syntax, such as `%objectname%`.
    
    For example, if your list of records is stored in a JSON object called accounts, enter %accounts%.
    
    To avoid Flexcard loading issues, don’t use the merge field syntax to reference a custom LWC. For example, if the name of the LWC is customlwc1, don’t use %customlwc1%.
11. Click **Activate**.
12. Click **Preview** to preview the Flexcard inside the LWC Omniscript.