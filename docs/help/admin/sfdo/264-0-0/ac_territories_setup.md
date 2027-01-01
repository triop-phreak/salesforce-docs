---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c63c29c4690ba53c9ecd9be8132f877fa5c0865a3a3466f982d1aadb9325728f
title: Set Up Territory Management for Recruiting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ac_territories_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ac_territories_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0772986af501f1d6bfe1f1b2aacace657ca74ba360dbe9be2565a2c1c460fc6
description: Enable Enterprise Territory Management and set up default access, territories, Account assignment rules, and assign Users on your recruiting team.
products:
  - Education
release: "264"
---
# Set Up Territory Management for Recruiting

Enable Enterprise Territory Management and set up default access, territories, Account assignment rules, and assign Users on your recruiting team.

- **[Prepare Prospect Records for Territory Management](https://help.salesforce.com/s/articleView?id=sfdo.ac_territories_setup.htm&release=264.0.0&type=5)**  
    Learn about why a prospect’s Account record is important and how to get your prospect data ready to use with Enterprise Territory Management.
- **[Enable Territory Management for Admissions Connect](https://help.salesforce.com/s/articleView?id=sfdo.ac_territories_setup.htm&release=264.0.0&type=5)**  
    To enable Enterprise Territory Management and customize default settings, users need Customize Application permission.
- **[Create Recruiting Territory Types](https://help.salesforce.com/s/articleView?id=sfdo.ac_territories_setup.htm&release=264.0.0&type=5)**  
    Territory types help you organize territories based on key characteristics, such as Geographic, State, City, Geocode, or First-Gen. Create types that make sense for your recruiting team. These types can later be used in reports.
- **[Create a Recruiting Territory Model and Individual Territories](https://help.salesforce.com/s/articleView?id=sfdo.ac_territories_setup.htm&release=264.0.0&type=5)**  
    A territory model connects all the moving parts—individual territories, Account assignment rules, and user assignments. We recommend planning out your model before entering it into Salesforce. Write down the territories you want to create and the Account criteria that each territory will use.
- **[Create Recruiting Territory Assignment Rules for Account Criteria](https://help.salesforce.com/s/articleView?id=sfdo.ac_territories_setup.htm&release=264.0.0&type=5)**  
    Territory assignment rules define the Account criteria that are used to assign the territory.
- **[Assign Territories to Recruiting Staff](https://help.salesforce.com/s/articleView?id=sfdo.ac_territories_setup.htm&release=264.0.0&type=5)**  
    With your territories and Account assignment rules in place, it’s time to assign your recruiters to territories. Don't overload recruiters with too many Accounts. Typically, most institutions know the regions or focus areas that have the biggest groups of prospects. Review and adjust your user assignments as your prospect pool changes or when you adjust your territory hierarchy.
- **[Set Up Recruiting Territories for Opportunities](https://help.salesforce.com/s/articleView?id=sfdo.ac_territories_setup.htm&release=264.0.0&type=5)**  
    If your institution is using Opportunities, you can assign territories to them. To set this up, you create and deploy an Apex class (Salesforce provides sample code that you can use as is) and enable the Opportunity assignment filter in Territory Settings. After your model is active, you run the filter to assign the territories based on date ranges, the status of the Opportunity, or you can set it up to run every time an opportunity is created. Alternatively, you can manually assign a territory to an Opportunity.
- **[Activate Your Territory Model and Run Assignment Rules](https://help.salesforce.com/s/articleView?id=sfdo.ac_territories_setup.htm&release=264.0.0&type=5)**  
    When you’re happy with your territories, Account rules, and assigned Users, activate your model and run assignment rules.

## Prepare Prospect Records for Territory Management

Learn about why a prospect’s Account record is important and how to get your prospect data ready to use with Enterprise Territory Management.

## Enable Territory Management for Admissions Connect

To enable Enterprise Territory Management and customize default settings, users need Customize Application permission.

1. From Setup, search for and then select **Territory Settings**.
2. Click **Enable Enterprise Territory Management**.
3. Define the Default Access Levels for your institution.
    
    We recommend these settings.
    
    - Account Access: View and edit accounts assigned to the territory
    - Contact Access: View and edit all contacts associated with accounts in the territory
    - Opportunity Access: View all opportunities associated with accounts in the territory
    - Case Access: View all cases associated with accounts in the territory
4. Optionally, if you’re using Opportunities, define Opportunity Access for Parent Territories and specify an Assignment Filter.
5. Save your changes.

For more information about these settings, see [Enable Features for Enterprise Territory Management](https://help.salesforce.com/s/articleview?id=sales.tm2_manage_organization_territories.htm&type=5) in Salesforce Help.

## Create Recruiting Territory Types

Territory types help you organize territories based on key characteristics, such as Geographic, State, City, Geocode, or First-Gen. Create types that make sense for your recruiting team. These types can later be used in reports.

For details and required permissions, see [Create Territory Types](https://help.salesforce.com/s/articleview?id=sales.tm2_create_territory_type.htm&type=5) in Salesforce Help.

## Create a Recruiting Territory Model and Individual Territories

A territory model connects all the moving parts—individual territories, Account assignment rules, and user assignments. We recommend planning out your model before entering it into Salesforce. Write down the territories you want to create and the Account criteria that each territory will use.

Here’s what a sample territory model looks like.

![Sample territory model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/admissions_connect/images/territory_model_sample.png)

For details and required permissions, see [Create a Territory Model Record](https://help.salesforce.com/s/articleview?id=tm2_create_terr_model.htm) and [Create Territories](https://help.salesforce.com/s/articleview?id=sales.tm2_create_territory.htm&type=5) in Salesforce Help.

## Create Recruiting Territory Assignment Rules for Account Criteria

Territory assignment rules define the Account criteria that are used to assign the territory.

For example, a rule for the territory called City: Sacramento has the following criteria: (`Account: Billing City` EQUALS Sacramento) AND (`Account: Billing State/Province` EQUALS California). The state is specified as an AND operator so that only Accounts from Sacramento, California, are included and not Accounts from other states with the same city. It’s common to adjust your rules as you work with more prospect data.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/images/icon_important.png)

Important Make sure that your rules are marked as Active so that they run when an Account record is created or updated.

For details and required permissions, see [Create Rules to Assign Accounts to Territories](https://help.salesforce.com/s/articleview?id=sales.tm2_assign_accounts_by_rules.htm&type=5) in Salesforce Help.

## Assign Territories to Recruiting Staff

With your territories and Account assignment rules in place, it’s time to assign your recruiters to territories. Don't overload recruiters with too many Accounts. Typically, most institutions know the regions or focus areas that have the biggest groups of prospects. Review and adjust your user assignments as your prospect pool changes or when you adjust your territory hierarchy.

For details and required permissions, see [Assign Users to Territories](https://help.salesforce.com/s/articleview?id=sales.tm2_assign_users_to_territories.htm&type=5) in Salesforce Help.

## Set Up Recruiting Territories for Opportunities

If your institution is using Opportunities, you can assign territories to them. To set this up, you create and deploy an Apex class (Salesforce provides sample code that you can use as is) and enable the Opportunity assignment filter in Territory Settings. After your model is active, you run the filter to assign the territories based on date ranges, the status of the Opportunity, or you can set it up to run every time an opportunity is created. Alternatively, you can manually assign a territory to an Opportunity.

For details, see the _[Enterprise Territory Management Implementation Guide](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/salesforce_implementing_territory_mgmt2_guide.pdf)_ and look at these topics. 

- How Does Filter-Based Opportunity Territory Assignment Work?
- Set Up and Deploy Filter-Based Opportunity Territory Assignment
- Assign a Territory Manually to an Opportunity

To copy the sample Apex class, see [OpportunityTerritory2AssignmentFilter Global Interface](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_interface_territorymgmt_opportunityterritory2assignmentfilter.htm) in the _[Apex Reference Guide](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ref_guide.htm)_ .

## Activate Your Territory Model and Run Assignment Rules

When you’re happy with your territories, Account rules, and assigned Users, activate your model and run assignment rules.

1. [Preview the assignments](https://help.salesforce.com/s/articleview?id=sales.tm2_preview_account_assignments.htm&type=5).
    
    Preview your Account assignments while they're in the planning stage. From the hierarchy view, click **Run Assignment Rules**.
2. [Activate the model](https://help.salesforce.com/s/articleview?id=sales.tm2_activate_territory_model.htm&type=5).
    
    When you activate your model, Accounts are shared and assigned to Users based on your assignment rules. From the hierarchy view, click **Activate**.
3. Run Account assignment rules.
    
    You can run assignment rules for the whole model or for individual territories. To run the assignment rules for the whole model, from the hierarchy view, click **Run Assignment Rules**. To run the assignment rule for a single territory, see [Run Assignment Rules for a Territory](https://help.salesforce.com/s/articleview?id=sales.tm2_run_assignment_rules.htm&type=5) in the Salesforce Help.
4. Optionally, [run the Opportunity assignment filter](https://help.salesforce.com/s/articleview?id=sales.tm2_run_ota_filter.htm&type=5).
    
    If you've enabled the Opportunity assignment filter, you can run the filter from the hierarchy view.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/images/icon_tip.png)

Tip To help your recruiting staff easily find territory details, create an Account list view for each territory and update the Account page layout with the Assigned Territories or Users in Assigned Territories related lists.

![Sample Account with assigned Territories](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/admissions_connect/images/territory_account_related_list.png)