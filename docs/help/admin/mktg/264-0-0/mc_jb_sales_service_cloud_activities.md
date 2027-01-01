---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 811bb1e215fc667a2579a34a7c471c0dc357c88c72887f21a3fb4638352cc941
title: Sales and Service Cloud Activities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_sales_service_cloud_activities.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_sales_service_cloud_activities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9ae12aad352dee77ec6df4612e1d42b4c456c79821356f85dade3d0d2749abe
description: Use Sales and Service Cloud canvas activities in Journey Builder to create or update object records for connected Marketing Cloud Engagement contacts. You can grant users access to create or edit Sales and Service Cloud activities, except users with the Marketing Cloud Engagement Administrator role.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Sales and Service Cloud Activities

Use Sales and Service Cloud canvas activities in Journey Builder to create or update object records for connected Marketing Cloud Engagement contacts. You can grant users access to create or edit Sales and Service Cloud activities, except users with the Marketing Cloud Engagement Administrator role.

Sales Cloud activities use Salesforce SOAP API to create, lookup, and update. There are three options when you configure an activity: Create, Simple Update, and Find and Update. A successful create or update stores the generated record ID as output data for the activity that you can access through Journey Data.

Activities are asynchronous. It’s possible that an update to Sales Cloud isn’t instantaneous depending on the number of updates that you’re making. Allow up to 24 hours to process the update. Only failures with UNABLE\_TO\_LOCK\_ROW errors are retried up to 10 times.

Activities use the same version of Salesforce SOAP API as the Marketing Cloud Connector.

When you copy a Sales or Service Cloud activity, you must configure the activity again.

Use activities to perform these actions.

- Create a lead when an Engagement contact enters a journey.
- Update a lead based on engagement within a journey.
- Create a CRM contact record when an Engagement contact reaches the activity.
- Update a CRM contact record with Engagement contact data.
- Update a custom object based on engagement within a journey.
- In some configurations, you can select to email the user who has been assigned to the object.
- Create a task when another object, such as a lead or contact, enters a journey.
- Associate a case or task to an account.
- Update a task based on a contact or lead’s response in a journey.
- Update a person or business account.

## Sales and Service Cloud Activity Types

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note

To configure or activate a journey that includes this type of activity, your user account must have a role assigned with these permissions allowed:

- Email | Integrations | Salesforce CRM
- Journey Builder | Sales and Service Cloud

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Object activity</td><td class="slds-cell-wrap" style="vertical-align:top;">Creates or updates a standard Salesforce object record, such as a lead, task, or custom object, when a contact in the journey reaches this activity. Use this activity to create or update a standard Salesforce object record, such as a lead or task, or a custom object record.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Campaign Member activity</td><td class="slds-cell-wrap" style="vertical-align:top;">Creates a connection between campaigns, contacts, and leads, which helps define a relationship to the status within a campaign. Use this activity to track important moments of engagement throughout the journey.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Convert Lead activity</td><td class="slds-cell-wrap" style="vertical-align:top;">Converts qualified leads from the Sales and Service Cloud into a contact or account. This activity schedules important actions, such as assigning a lead owner, creating an opportunity or task, and changing the lead’s conversion status.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Task activity</td><td class="slds-cell-wrap" style="vertical-align:top;">Creates a task in Sales and Service Cloud for each Engagement contact that reaches this activity. For more information, see <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_co_marketing_cloud_connect.htm&amp;language=en_US" target="_blank">Marketing Cloud Connect</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Account activity</td><td class="slds-cell-wrap" style="vertical-align:top;">Creates or updates an account in Sales and Service Cloud for each contact that reaches this activity. If you have a Person Account, you can create or update both Business and Person Account activities. To learn more about how to configure activities with Person Accounts, see <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_jb_use_person_accounts_with_sales_and_service_cloud_activities.htm&amp;language=en_US" target="_blank">Use Person Accounts with Sales and Service Cloud Activities</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Contact activity</td><td class="slds-cell-wrap" style="vertical-align:top;">Creates or updates a contact from Sales or Service Cloud using Sales or Service Cloud data brought into a journey or Engagement contact data.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Case activity</td><td class="slds-cell-wrap" style="vertical-align:top;">Creates a case and associates it to the Sales and Service Cloud contact that matches the Engagement contact's ID. Or create a Sales and Service Cloud contact to relate to the case.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Lead activity</td><td class="slds-cell-wrap" style="vertical-align:top;">Creates or updates a lead from Sales or Service Cloud using Sales or Service Cloud data brought into a journey or Engagement contact data.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Opportunity activity</td><td class="slds-cell-wrap" style="vertical-align:top;">Creates an opportunity record in the Sales and Service Cloud. Use Engagement contact attributes to populate the fields in the opportunity record, or populate each record with fixed values you choose.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=mktg.mc_jb_legacy_activities.htm&amp;language=en_US" target="_blank">Legacy activities</a></td><td class="slds-cell-wrap" style="vertical-align:top;">These Sales and Service Cloud canvas activities appear in old journeys but are no longer available to use in new journeys.</td></tr></tbody></table>

- **[Account Activity in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_account_activity_sales_service.htm&release=264.0.0&type=5)**  
    To create or update an account in Sales or Service Cloud based on attribute relationships, use the Account activity in the Marketing Cloud Engagement Journey Builder app. Populate Sales or Service Cloud account fields with Marketing Cloud Engagement attributes, other values from the journey, or with fixed values you designate.
- **[Campaign Member Activity in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_campaign_member_activity.htm&release=264.0.0&type=5)**  
    The Campaign Member activity in Journey Builder provides a connection between campaigns, contacts, and leads. This connection helps define a relationship between the contact or lead and the status within a campaign. Use the Campaign Member activity to track important moments of engagement throughout the journey.
- **[Contact Activity in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_contact_activity_sales_service.htm&release=264.0.0&type=5)**  
    Use the Contact Activity in Journey Builder to create or update a Sales and Service Cloud contact based on attribute relationships. Or populate Sales and Service Cloud contacts with values from Marketing Cloud Engagement attributes.
- **[Convert Lead Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_convert_lead_activity.htm&release=264.0.0&type=5)**  
    Use the Convert Lead activity in Journey Builder to convert qualified leads from Sales and Service Cloud into a contact or an account. Assign a lead owner and notify that person via email. Create an opportunity and task.
- **[Object Activity in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_object_activity.htm&release=264.0.0&type=5)**  
    Use the Object activity in Journey Builder to create or update a Sales or Service Cloud record in an object. You can also use this activity to create or update a custom object.
- **[Task Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_task_activity.htm&release=264.0.0&type=5)**  
    Use the Task activity to create a Sales or Service Cloud task with pre-populated field values. Connect Journey Builder and contacts, leads, and tasks. Create or update a Sales or Service Cloud task for a contact or lead that reaches this journey activity. The activity assigns tasks to the contact or lead owner, Salesforce System user, or a custom-defined user.
- **[Sales and Service Cloud Legacy Activities in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_legacy_activities.htm&release=264.0.0&type=5)**  
    These Sales and Service Cloud canvas activities appear in old journeys but are no longer available as options for new journey activities.
- **[Best Practices for Integration Activity Fields](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_tips_for_activity_fields.htm&release=264.0.0&type=5)**  
    Sales and Service Cloud activities follow a similar configuration workflow. Consider these tips during configuration.
- **[Sales and Service Cloud Activity Field Validation and Error Handling](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_sales_service_activity_validation_error.htm&release=264.0.0&type=5)**  
    Review the requirements for Sales and Service Cloud activity field values. Incorrect field values can cause activity errors in Journey Builder.
- **[Journey Builder Sales and Service Cloud Best Practices](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_sales_service_cloud_best_practices.htm&release=264.0.0&type=5)**  
    Review these best practices to prevent a Sales or Service Cloud activity from negatively impacting your account. Adhering to these practices can reduce impact on other journeys in your enterprise and improve processing times.

#### See Also

- [Journey Builder Sales and Service Cloud Best Practices](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_sales_service_cloud_best_practices.htm&release=264.0.0&type=5 "Review these best practices to prevent a Sales or Service Cloud activity from negatively impacting your account. Adhering to these practices can reduce impact on other journeys in your enterprise and improve processing times.")
- [Marketing Cloud Connect](https://help.salesforce.com/s/articleView?id=mktg.mc_co_marketing_cloud_connect.htm&language=en_US)