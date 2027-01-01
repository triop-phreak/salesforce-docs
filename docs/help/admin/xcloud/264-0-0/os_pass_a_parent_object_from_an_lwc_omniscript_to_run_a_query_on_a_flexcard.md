---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83a8ccc72527e0b29c82b2c998c2d2105db786611e3bb76d8bc555c267ce221a
title: Pass a Parent Object from an LWC Omniscript to Run a Query on a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_pass_a_parent_object_from_an_lwc_omniscript_to_run_a_query_on_a_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_pass_a_parent_object_from_an_lwc_omniscript_to_run_a_query_on_a_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33cbd364bb0df30ada1fc7e287688c2685732af30505d3d6ae3415fe02249e27
description: For the managed package runtime, pass a Parent object from the LWC Omniscript to the Flexcard. The LWC Omniscript is the parent of the embedded Flexcard. The Parent context variable must be used in the Flexcard where merge fields are supported, such as {Parent.Id}.
products:
  - Omnistudio
release: "264"
---
# Pass a Parent Object from an LWC Omniscript to Run a Query on a Flexcard (Managed Package)

For the managed package runtime, pass a Parent object from the LWC Omniscript to the Flexcard. The LWC Omniscript is the parent of the embedded Flexcard. The **Parent** context variable must be used in the Flexcard where merge fields are supported, such as {Parent.Id}.

This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

The parent object in the Omniscript data JSON can have any name, as long as it is astructured JSON object with fields that match the name of the parent attribute expected by the Omniscript from the Flexcard. For example, the JSON object name can be parent or account, such as `"parent" : {"Id" : "1234567"}` or `"account" : {"Id" : "1234567"}`.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_warning.png)

Warning Don't pass a JSON object in string format (a JSON object converted into a string) to the parent attribute. Flexcards don’t support this format. Passing data as a string, especially when it contains special characters, can cause the Flexcards to fail to render correctly. Always ensure the data is passed as a structured object.

1. In your org, go to the Flexcards tab and click a version of a Flexcard to open the Flexcard Designer. Or, create a new Flexcard.
2. Configure your data source if you haven't already in Step 1.
3. Add data elements such as Fields, Datatables, and so on, from the Build panel onto the Canvas.
4. Add a **{Parent}** merge field, such as {Parent.Id}, in your Flexcard where merge fields are supported such as in an SOQL query, a Text element, an Input Parameter, and so forth.
5. In the Setup panel, check **Omniscript Support**.
6. Click **Activate**.
7. Embed your Flexcard in an LWC Omniscript with the Custom LWC element in the LWC Omniscript Designer.
8. In the **Custom Lightning Web Component Properties** section of the Properties panel, add parent-attribute as the **Property Name**, and set the **Property Source** to the parent JSON object that contains parent attributes. Use Omniscript merge field syntax, such as `%objectname%`, to enter the node as a merge field.
    
    For example, if your parent object is stored in a JSON object called account, enter %account%.
    
    To avoid Flexcard loading issues, don’t use the merge field syntax to reference a custom LWC. For example, if the name of the LWC is customlwc1, don’t use %customlwc1%.
9. Click **Activate**.
10. Click **Preview** to preview the Flexcard inside the Omniscript.