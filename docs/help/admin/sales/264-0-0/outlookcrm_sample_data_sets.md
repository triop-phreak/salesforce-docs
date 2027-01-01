---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 361a6ed62a783ab2c78a507eaba18a3ddfbea23cee020fa30bda489c451bf677
title: Sample Lightning Sync and Salesforce for Outlook (Retiring) Datasets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/outlookcrm_sample_data_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sample_data_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a5d234281dfc1efdcc26846807e026874b4a6b4255b2360d350b4c4894c03b9
description: Because users with the same role usually have similar data sync requirements, many administrators create sync configurations based on the positions in their organization. The following sample datasets are for common Salesforce groups. Your Salesforce for Outlook and Lightning Sync users have unique needs, but you can use these examples as a reference to help you get started creating Outlook configurations (for Salesforce for Outlook users) and Lightning Sync configurations (for Lightning Sync users).
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Sample Lightning Sync and Salesforce for Outlook (Retiring) Datasets

Because users with the same role usually have similar data sync requirements, many administrators create sync configurations based on the positions in their organization. The following sample datasets are for common Salesforce groups. Your Salesforce for Outlook and Lightning Sync users have unique needs, but you can use these examples as a reference to help you get started creating Outlook configurations (for Salesforce for Outlook users) and Lightning Sync configurations (for Lightning Sync users).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, if <a href="https://help.salesforce.com/articleView?id=000351596&amp;type=1&amp;mode=1&amp;language=en_US" target="_blank">Salesforce Classic is available in your org</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the purchase of Sales Cloud or Government Cloud in: <strong>Personal</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

## Sales Manager

Sales managers usually need to see the records they own and the records of the users who report to them. In addition, they need to see the latest contact information for anyone associated with large deals in the pipeline and any upcoming meetings that are related to these deals. They also like to have their Chatter contacts in Outlook.

Sample Outlook Configuration for Sales Managers:

```
Contacts
		Contacts: User's Records, User's Team's Records
		Contacts on Opportunities: User's Team's Records
		Contacts on Accounts: User's Team's Records
		Contacts in Chatter: Records User is Following
	
	Events
		Events: User's Records
			Date greater or equal TODAY
	Tasks
		Tasks: User's Records
			Date greater or equal TODAY
```

## Sales Engineer

Sales Engineers often only need the contacts owned by them and the other members of their opportunity teams. They also want their Chatter contacts, a record of the past month's meetings, and a schedule of all future meetings.

Sample Outlook Configuration for Sales Engineers:

```
Contacts
		Contacts: User's Records
		Contacts on Opportunities: User's Opportunity Teams' Records
		Contacts in Chatter: Records User is Following
	
	Events
		Events: User's Records
			Date greater or equal LAST MONTH
	
	Tasks
		Tasks: User's Records
			Date greater or equal LAST MONTH
```

## Account Executive

Account executives need to see contacts related to their accounts and opportunities. The opportunities are filtered so only contacts related to open opportunities with a probability of over 40% sync. They also like to sync their Chatter contacts, all future meetings, and all meetings from the last two months.

Sample Outlook Configuration for Account Executives:

```
Contacts
		Contacts on Opportunities: User's Records
			(Probability (%) greater than 40) AND (Stage not equal to Closed Won,Closed Lost
		Contacts on Accounts: User's Records
		Contacts in Chatter: Records User is Following
	
	Events
		Events: User's Records
			Date greater or equal LAST 60 DAYS
	
	Tasks
		Tasks: User's Records
			Date greater or equal LAST 60 DAYS
```

#### See Also

- [Define Datasets for Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_def_data_sets.htm&release=264.0.0&type=5 "Datasets consist of filters that limit what records sync. Each configuration must have a dataset in order for users to sync with Outlook.")