---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6872b91226196d138013f12b78eb97d63ecfc70f2911845ae64c6a3c0f572058
title: Create a GUID Field
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/deployment-guide/deployment-create-guid-field.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/deployment-create-guid-field.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbe167c0edad12fec8b5e58d956aebeb29c686c9447453507e1e56626ac779e0
products:
  - Revenue Cloud
---

# Create a GUID Field

Add a GUID field to all objects used during your deployment to ensure unique identification of records across environments.

1.  From Setup, in the Quick Find box, find and select **Object Manager**.

2.  Select an object.

3.  Click **Fields & Relationships**.

4.  Click **New**.

5.  Select **Text** for the data type.

6.  Enter a field label and field name.

7.  Enter a length.

    We recommend 255 to avoid any errors related to ID length.

8.  Select **Unique** and **External ID**.

    **important:** Selecting these attributes ensures that every record gets a unique ID.

9.  Click **Next**.

10. Select the appropriate profiles for field access, optionally add the field to page layouts, and then click **Save**.

11. Repeat this process for all Salesforce objects related to your deployment plan.


**note:** Alternatively, you can create GUID fields by using the Metadata API. For more information, see [Understanding Metadata API](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm) and the [Custom Field](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/customfield.htm) metadata type.

