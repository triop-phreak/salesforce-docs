---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8fe9bf3fafa5a59b2a3a910c87530875c8d2ee8f4f8edb5d85fdd0bb72ae455
title: Opportunity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_opportunity.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_opportunity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d04130152b62abb2d7103a13f80ffb6dcbb1136db35767296933a7e0df9c87da
description: An Opportunity represents an official chance for a prospect to enroll at your institution.
products:
  - Education
release: "264"
---
# Opportunity

An Opportunity represents an official chance for a prospect to enroll at your institution.

- **[Sample Uses for Opportunity](https://help.salesforce.com/s/articleView?id=sfdo.eda_opportunity.htm&release=264.0.0&type=5)**  
    When a potential student signals interest in your institution, recruiting and admissions teams have a window of chance to engage with that person and get them to enroll. The Opportunity object tracks data related to that official chance, such as the prospect’s desired start term, campus, degree level, the probability of the opportunity itself, and any other details that you want to include.
- **[Opportunity Record Types](https://help.salesforce.com/s/articleView?id=sfdo.eda_opportunity.htm&release=264.0.0&type=5)**  
    EDA doesn’t provide any record types for Opportunities. Create them for your institution if required.
- **[Configure Opportunity](https://help.salesforce.com/s/articleView?id=sfdo.eda_opportunity.htm&release=264.0.0&type=5)**  
    Set up Opportunity data for your educational institution and learn about the steps required to maintain the data.
- **[Create an Opportunity Record](https://help.salesforce.com/s/articleView?id=sfdo.eda_opportunity.htm&release=264.0.0&type=5)**  
    Some institutions choose to have a single Opportunity record represent the chance to enroll a prospect, regardless of how many different terms and programs the prospect is interested in. Other institutions, especially those looking for more granular data, choose to create multiple Opportunities for a single prospect, such as one for Term and one for Academic Program.
- **[Things to Know About Maintaining Opportunity Data](https://help.salesforce.com/s/articleView?id=sfdo.eda_opportunity.htm&release=264.0.0&type=5)**  
    To help you monitor Opportunities through the different stages, consider creating a dashboard for you and your team.

## Sample Uses for Opportunity

When a potential student signals interest in your institution, recruiting and admissions teams have a window of chance to engage with that person and get them to enroll. The Opportunity object tracks data related to that official chance, such as the prospect’s desired start term, campus, degree level, the probability of the opportunity itself, and any other details that you want to include.

## Opportunity Record Types

EDA doesn’t provide any record types for Opportunities. Create them for your institution if required.

## Configure Opportunity

Set up Opportunity data for your educational institution and learn about the steps required to maintain the data.

- **[Initial Configuration for Opportunity](https://help.salesforce.com/s/articleView?id=sfdo.eda_opportunity.htm&release=264.0.0&type=5)**  
    EDA doesn't provide any settings specific for Opportunities.
- **[Keep Up with Opportunity Updates](https://help.salesforce.com/s/articleView?id=sfdo.eda_opportunity.htm&release=264.0.0&type=5)**  
    As with all objects, verify and customize the security settings, navigation, and layouts for Opportunity, as needed.

### Initial Configuration for Opportunity

EDA doesn't provide any settings specific for Opportunities.

Keep in mind that Opportunity is a sales-focused standard object, which means that your institution is unlikely to use all of the available fields. To help make the object more relevant to educational institutions, EDA includes a few custom fields on the object and a page layout. Make sure to assign this page layout to people that you want to work with Opportunity records.

The Stage field can help you track how close the prospect is to enrolling at your institution. Consider updating the default picklist values for this field as they're very sales-focused. For example, you can add custom Stage values that represent your recruiting cycle: Application Started, Application Submitted, Admitted, Rejected, Enrolled. Remember to map each value to an open or closed Status. Next, you can create a Sales Process, which contains the Stages of an Opportunity, and then update the Opportunity path. For more information, see [Add or Edit Picklist Values](https://help.salesforce.com/s/articleview?id=platform.updating_picklists.htm&type=5), [Create Multiple Business Processes](https://help.salesforce.com/s/articleview?id=platform.creating_multiple_business_processes.htm&type=5), and [Create a Path](https://help.salesforce.com/s/articleview?id=sales.path_create.htm&type=5) in Salesforce Help.

Your institution can also use Opportunity Contact Roles to identify other people related to the Opportunity. For example, you can track a parent or guardian's contact information in addition to the applicant. For more information, see [Opportunity Contact Roles](https://help.salesforce.com/s/articleview?id=sales.sales_core_opp_contact_roles.htm&type=5) in the Salesforce Help.

To learn about the standard Opportunity settings that Salesforce provides and how to customize them for your institution, read [Set Up Opportunities and Opportunity Products](https://help.salesforce.com/s/articleview?id=sales.opp_setup.htm&type=5) and [Administer Opportunity Teams](https://help.salesforce.com/s/articleview?id=sales.opp_team_setup.htm&type=5) in Salesforce Help.

### Keep Up with Opportunity Updates

As with all objects, verify and customize the security settings, navigation, and layouts for Opportunity, as needed.

Follow the general instructions in [Display a New Custom Object After a Product Release](https://help.salesforce.com/s/articleView?id=sfdo.eda_configure_addresses.htm&release=264.0.0&type=5 "When we release new objects, they’re not automatically displayed in your existing org."), keeping in mind that you're editing settings for a standard object rather than a custom object.

## Create an Opportunity Record

Some institutions choose to have a single Opportunity record represent the chance to enroll a prospect, regardless of how many different terms and programs the prospect is interested in. Other institutions, especially those looking for more granular data, choose to create multiple Opportunities for a single prospect, such as one for Term and one for Academic Program.

- **[Create an Opportunity with Automation](https://help.salesforce.com/s/articleView?id=sfdo.eda_opportunity.htm&release=264.0.0&type=5)**  
    If your institution uses automation to create Opportunity records, make sure to link the Account Name field to the prospect’s Account record. Make sure to use a naming convention on the Opportunity Name field as EDA provides no automation to maintain this field. Also consider automating the Close Date and Stage fields as they’re required.
- **[Create an Opportunity During Lead Conversion](https://help.salesforce.com/s/articleView?id=sfdo.eda_opportunity.htm&release=264.0.0&type=5)**  
    When you convert a Lead to a Contact, the name that you specify for the Opportunity record becomes the Opportunity Name. By default, the Opportunity record uses the Lead's Company field followed by a hyphen. When converting Leads, specify a name for the Opportunity that makes sense for your institution.
- **[Create an Opportunity Manually](https://help.salesforce.com/s/articleView?id=sfdo.eda_opportunity.htm&release=264.0.0&type=5)**  
    Manually capture opportunities for prospects to enroll at your institution, such as to track information that’s not covered by automation or conversion.

### Create an Opportunity with Automation

If your institution uses automation to create Opportunity records, make sure to link the Account Name field to the prospect’s Account record. Make sure to use a naming convention on the Opportunity Name field as EDA provides no automation to maintain this field. Also consider automating the Close Date and Stage fields as they’re required.

### Create an Opportunity During Lead Conversion

When you convert a Lead to a Contact, the name that you specify for the Opportunity record becomes the Opportunity Name. By default, the Opportunity record uses the Lead's Company field followed by a hyphen. When converting Leads, specify a name for the Opportunity that makes sense for your institution.

For more information about converting a Lead, see [Convert Lead Records to Contact Records](https://help.salesforce.com/s/articleView?id=sfdo.eda_lead.htm&release=264.0.0&type=5 "When you convert a Lead is up to your institution, but we recommend doing so when a suspect signals interest, thus becoming a prospect. When converting a Lead, the fields on the record create three records: Contact, Account, and optionally Opportunity.").

### Create an Opportunity Manually

Manually capture opportunities for prospects to enroll at your institution, such as to track information that’s not covered by automation or conversion.

1. Click the Opportunity tab and click **New**. If you don't see the tab, find it from the App Launcher.
2. Enter relevant details for these required fields.
    
    - **Opportunity Name**
        
        Enter a name that matches the naming conventions defined by your institution. For example, Last\_Name - Application\_Type Term or Lombard - Undergrad Fall 22' for a prospect named Louis Lombard.
    - **Close Date**
        
        Enter the date you plan to close the opportunity. Sometimes this date is the start of a Term.
    - **Stage**
        
        Select the current stage the Opportunity is in, such as Prospecting or a custom value.
3. Specify EDA-specific details and other fields, such as Account Name, Desired Campus, Desired Start Term, Desired Degree Level and Completed FAFSA.
4. Save your changes.

## Things to Know About Maintaining Opportunity Data

To help you monitor Opportunities through the different stages, consider creating a dashboard for you and your team.

For additional details about creating, cloning, and sharing your Opportunities, see [Manage Your Opportunities](https://help.salesforce.com/s/articleview?id=sales.opp_manage.htm&type=5) in Salesforce Help.