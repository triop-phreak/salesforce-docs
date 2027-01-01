---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b5535ac04fe4013df200e13aceae4d0dfa0c3a0ddac66c8d45781dd978ecf27
title: Adjust Publication Frequency Picklist Values for Print Media Placements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_print_change_the_publication_frequency.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_print_change_the_publication_frequency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17a660cfd8b0ef6c4c0596acee7b8610bf22a6a2bb7e1dd38292e5a198cd1524
description: Advertising Sales Management comes with pre-defined Publication Frequency picklist values for print media placements. If necessary, you can add, edit, or remove picklist values for Publication Frequency.
products:
  - Media
release: "264"
---
# Adjust Publication Frequency Picklist Values for Print Media Placements

Advertising Sales Management comes with pre-defined Publication Frequency picklist values for print media placements. If necessary, you can add, edit, or remove picklist values for Publication Frequency.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

The pre-defined picklist values include Daily, Weekly, Fortnightly, Monthly, Quarterly, and Yearly. You can use these picklist values, or edit them to meet your business needs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note Edit the picklist values like you would any picklist field in Salesforce. However, if you'd like to add a new picklist value, you must first create a custom implementation class, before you can add the picklist value.

Before adding a new picklist value, add a custom implementation class for InsertMediaPrintIssues.

- In your Advertising Sales Management org, use the App Launcher to navigate to Interface Implementations.
- Search for and click **InsertMediaPrintIssues**, and click **Related**.
- To create an Interface Implementation Detail, click **New**.
- Enter the Available Implementation, and select **Active** and **Default**.
- Click **Save**.
- Under the Interface Implementation Details, set the active implementation class to the implementation detail you created.

The following is the expected input for the custom implementation class.

```
{
"MediaChannelSObject": <Media channel Entity name 'MediaChannel'>,
"StartDate": <Start date for issue record creation>,
"EndDate": <End Date  for issue record creation>,
"FrequencyCycle": <Frequency of issues to be generated, eg:- daily, monthly...>,
"FrequencyCycleInterval": <Interval of the frequency>,
"AdvertisingDeadline": <Number of days for deadline>
}
```

The following is a sample output for the custom implementation class.

```
Expected Output: 
{
"message": <success or failure message>,
"status": <true / false>
}
```

After adding the custom implementation class, follow these steps to add new picklist values:

1. Go to **Settings** and then click **Setup**.
2. From Setup, in the Quick Find box, enter **Object Manager**, and then select **Object Manager**.
3. Click **Media Channel**.
4. Under Fields & Relationships, click **Publication Frequency**.
5. In the Publication Frequency Picklist Values section, click **New**.
6. Add one or more picklist values in the space provided. For multiple picklist values, type each value on a new line.
7. Click **Save**.