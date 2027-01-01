---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d39983f8caecdc03297ccab3c675d39dffa620af4bd27456c8a0ee25109a8cf7
title: Using Salesforce Picklists with Omniscript Inputs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_tie_a_picklist_to_salesforce_21624.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_tie_a_picklist_to_salesforce_21624.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b8df2bf9631c3c0f39405f85fc64f1b6e7ade82b4e51f450b260c18ebb5a6d5
description: You can dynamically populate a Select, Multi-Select, or Radio element in an Omniscript with values from a picklist in your Salesforce org or with a custom Apex class.
products:
  - Omnistudio
release: "264"
---
# Using Salesforce Picklists with Omniscript Inputs

You can dynamically populate a Select, Multi-Select, or Radio element in an Omniscript with values from a picklist in your Salesforce org or with a custom Apex class.

For example, an Omniscript to update cases requires the Status element to dynamically populate. These status values are from the **Status** field on the Case object.

![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/salesforce_casefield_status.png)

To do this, select **SObject** as the **Option Source** type and type Case.Status:

Now the form retrieves and dynamically populates the list with values from Case.Status:

![A status list with values pulled from the Case object](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/salesforce_omniscript_updatecasestep.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note

If the object or field name are custom, they must be preceded with the NameSpace of the package—for example, **vlocity\_cmt\_\_Party\_\_c.vlocity\_cmt\_\_Location\_\_c** or **Case.vlocity\_cmt\_\_Amount\_\_c**.

You can also use a custom class to populate lists in Omniscripts. See the sample code for instructions on implementation.

If the values of the list are [dependent on another field](https://help.salesforce.com/apex/HTViewHelpDoc?id=fields_about_dependent_fields.htm&language=en_US), add the information for that field in the Controlling Field section. Follow the instructions above to define the controlling field and also enter the element name for the field on the form.