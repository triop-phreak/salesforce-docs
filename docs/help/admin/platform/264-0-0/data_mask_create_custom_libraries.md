---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bbf3ba15a2ca6ab2448b6bc1a671109d482f6cc6ccb5dad253bfb77e6dc8545
title: Create Custom Libraries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_mask_create_custom_libraries.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_mask_create_custom_libraries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b96026f10ec1c679aa78acedda0ebb62c42937cb3fedaa5bb56f43b24c701d8
description: Create a custom library that’s separate from the predefined Data Mask libraries. Custom libraries can contain any string value, such as long text, integers, and non-English characters.
products:
  - Salesforce Platform
release: "264"
---
# Create Custom Libraries

Create a custom library that’s separate from the predefined Data Mask libraries. Custom libraries can contain any string value, such as long text, integers, and non-English characters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Salesforce Data Mask managed package (Legacy) add-on license.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note This content relates to the Data Mask managed package. Read about Accelerate and Anonymize in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

Create, edit, or clone string value custom libraries from the Data Mask Custom Value Libraries tab.

1. From the Data Mask Custom Value Libraries tab, select **New**.
2. Enter a name for this library to help you remember its purpose.
3. Enter a description of the values for the library. Currently, String is the only available content type.
4. To make your library accessible in your configurations, select **Active**. Libraries marked Active are accessed in a Data Mask configuration by using the **Replace with Custom Library** action on a field. Leave it unchecked if you’re not yet ready to use it, as inactive libraries are unavailable in your configurations.
5. Click **Save Changes**. You see your new library page. To create multiple libraries, click **Save and New**.
6. Click **Create with Einstein** to ask Einstein to generate a custom library. Or, manually enter your string in the Add Entry field. Add any string value, such as long text, integers, and non-English characters. You can copy and paste longer text strings into the field. The Preview box shows what you added to the Library. If you decide that you don’t want to add an item, remove it by clicking the **X** next to it.
7. When you finish adding all the strings, click **Save Changes**. Your library is ready for use when creating a configuration.
8. At this point, you have several options. You can click the **Edit** button to make any updates to the library that you created. You can click the **Delete** button to remove your library completely, which can’t be undone. Or you can click the **Clone** button to make a copy of your created library. Before saving, you must change the library name.
9. To view your custom library in the list of libraries, click the **Data Mask Custom Value Libraries** tab. From this list view, you can edit the library name or description, change from active to inactive, sort, or delete the library.
10. To test your new library, validate it by including it in a Data Mask configuration.
    
    These predefined Data Mask library values are included: First Name, Last Name, Company Name, Email, Street, City, Country, Country (Abbr.), State, Postal Code, Phone Number, and Social Security Number.