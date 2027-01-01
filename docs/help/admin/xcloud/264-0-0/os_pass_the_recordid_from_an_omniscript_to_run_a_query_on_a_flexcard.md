---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34423219b51831fee333717bd0e54ef6e27478494746c1cac98ea872f6249c3f
title: Pass the RecordId from an Omniscript to Run a Query on a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_pass_the_recordid_from_an_omniscript_to_run_a_query_on_a_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_pass_the_recordid_from_an_omniscript_to_run_a_query_on_a_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e9dabce20248e88b8e9085dfb51b2f2a42517a0376dc53659a12673e3b1dd72
description: For the managed package runtime, pass the recordId context variable from an LWC Omniscript to an embedded Flexcard to run a query on the Flexcard. The query returns the data that populates the Flexcard data fields and actions.
products:
  - Omnistudio
release: "264"
---
# Pass the RecordId from an Omniscript to Run a Query on a Flexcard (Managed Package)

For the managed package runtime, pass the **recordId** context variable from an LWC Omniscript to an embedded Flexcard to run a query on the Flexcard. The query returns the data that populates the Flexcard data fields and actions.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For example, if your Flexcard has an Omnistudio Data Mapper that gets Account Cases, the fields and actions get updated based on the value of the recordId set in the LWC Omniscript data JSON. If you use the {recordId} merge field in your Flexcard such as in an SOQL query or a Text element, that data that relies on that merge field is also updated based on the recordId coming from the LWC Omniscript data JSON.

1. In your org, go to the Flexcards tab and click a version of a Flexcard to open the Flexcard Designer. Or, create a new Flexcard.
2. Configure your data source if you haven't already.
3. Add data elements such as Fields, Actions, and so on, from the Build panel onto the canvas.
4. In the Setup panel, check **Omniscript Support**.
5. Click **Activate**.
6. Embed your Flexcard in an LWC Omniscript with the Custom LWC element in the LWC Omniscript Designer.
7. In the **Custom Lightning Web Component Properties** section of the Properties panel, add record-id as the **Property Name**.
    
    Because the Property Name is an HTML attribute, it must be written in kebab case, with words separated by a dash. See [Property and Attribute Names](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.js_props_names).
8. Set the **Property Source** to a JSON node that contains a recordId. Use Omniscript merge field syntax, such as `%nodename%`, to enter the node as a merge field.
    
    For example, if your recordId is stored in a JSON node called ContextId, enter %ContextId%.
    
    To avoid Flexcard loading issues, don’t use the merge field syntax to reference a custom LWC. For example, if the name of the LWC is customlwc1, don’t use %customlwc1%.
9. Click **Activate**.
10. Click **Preview** to preview the Flexcard inside the Omniscript.