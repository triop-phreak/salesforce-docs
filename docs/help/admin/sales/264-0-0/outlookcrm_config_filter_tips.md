---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fad401a0dd8bfa81c81522efc3d2d46e64f4c4e3eac97fd955ad29de564c84fa
title: Salesforce for Outlook (Retiring) Contact Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/outlookcrm_config_filter_tips.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_filter_tips.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccb9f3727862b3fe8b80bd7e129596674629d94d67748c53d1ba22382c82ab4b
description: Contact filters control the number of records that Salesforce for Outlook users can sync between Outlook and Salesforce. Review these tips when using contact filters.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Salesforce for Outlook (Retiring) Contact Filters

Contact filters control the number of records that Salesforce for Outlook users can sync between Outlook and Salesforce. Review these tips when using contact filters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, if <a href="https://help.salesforce.com/articleView?id=000351596&amp;type=1&amp;mode=1&amp;language=en_US" target="_blank">Salesforce Classic is available in your org</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the purchase of Sales Cloud or Government Cloud in: <strong>Personal</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

- The criteria you specify are AND based. That is, if you specify more than one criterion, the result includes only records that match all of the criteria.
- If entering a date, use the format allowed by your Locale setting. You can also use special date values like TODAY, NEXT WEEK, NEXT YEAR, LAST <number> DAYS, and so on.
- Place quotation marks around numbers or other data that includes commas. For example Amount equals "10,000" returns records that have an amount of $10,000 but Amount equals 10,000 returns $10,000 as well as $10 and $0.
- When you use the “less than,” "greater than,” “less or equal,” or “greater or equal” operators on fields that have numeric values, records with blank or “null” values are returned as if their value is zero (0).
- To limit results to records that are blank or contain “null” values for a particular field, choose the field and the “equals” or “not equal to” operators, leaving the third field blank. For example, Amount equals returns records with blank amount fields. You can search for blank values or other specified values at the same time. For example, Amount equals 1,,2 returns records where the Amount is blank or contains the value “1” or “2”. For example, if you create a workflow a filter for accounts with the criteria Annual Revenue less than 100000, account records match if their Annual Revenue is blank.
- To search for phone numbers, include the exact phone number formatting or example, Phone starts with (561).
- Separate search terms by commas to filter by more than one value. You can enter up to 80 characters, including commas and spaces. For example, to search for accounts in California, New York, or Washington, use State contains CA,NY,WA.
- When you filter on standard long text area fields, such as Description, only the first 1000 characters of the field are searched.
- You can use the **Get Record Count** button to check how many records sync for a sample Salesforce for Outlook user based on the configuration's filters.

If you need to reference user information in your contact filters, you can add these merge fields to them.

 
| Merge Field | Description |
| --- | --- |
| `$User.ID` | References the ID of the current user. This merge field can be applied to fields that contain a user lookup. The valid operators for this merge field are Equals and Not Equal To. When creating mobile view filters that reference an owner field, you can only use the `$User.ID` merge field. |
| `$User.Username` | References the username of the current user. This merge field can be applied to any text or lookup field, except picklists. The valid operators for this merge field are Equals, Not Equal To, Greater Than or Equal, Less Than or Equal, Contains, Does Not Contain, and Starts With. |
| `$User.Firstname` | References the first name of the current user. This merge field can be applied to any text or lookup field, except picklists. The valid operators for this merge field are Equals, Not Equal To, Greater Than or Equal, Less Than or Equal, Contains, Does Not Contain, and Starts With. |
| `$User.Lastname` | References the last name of the current user. This merge field can be applied to any text or lookup field, except picklists. The valid operators for this merge field are Equals, Not Equal To, Greater Than or Equal, Less Than or Equal, Contains, Does Not Contain, and Starts With. |
| `$User.Fullname` | References the first and last name of the current user. This merge field can be applied to any text or lookup field, except picklists. The valid operators for this merge field are Equals, Not Equal To, Greater Than or Equal, Less Than or Equal, Contains, Does Not Contain, and Starts With. |

#### See Also

- [Configure Contact Filters for Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_contact_filters.htm&release=264.0.0&type=5 "Specify which contacts sync between Microsoft® Outlook® and Salesforce for your sales teams.")
- [Define Datasets for Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_def_data_sets.htm&release=264.0.0&type=5 "Datasets consist of filters that limit what records sync. Each configuration must have a dataset in order for users to sync with Outlook.")
- [Check the Size of Salesforce for Outlook (Retiring) Datasets](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_test_size.htm&release=264.0.0&type=5 "You can use the Get Record Count button to check how many records sync for a sample Salesforce for Outlook user based on the configuration's filters. If the numbers are too high or low, you can adjust the filters and check the size again. The maximum record count is 5000 per object.")