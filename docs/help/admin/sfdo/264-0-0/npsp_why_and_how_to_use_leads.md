---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d874d97000450e2c0c957bdd16534f0db3dd0f9cd411fdc6dfc689fd9800c523
title: Why and How to Use Leads
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_why_and_how_to_use_leads.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_why_and_how_to_use_leads.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa27d739ca2e56471c78ce913e522bd55b130c28e314302c0a1190e4ca1e6729
description: Leads are more temporary than Contacts. Use Leads to record that someone may be interested in interacting with your organization. Once you're confident the person is going to donate, volunteer, or engage with your organization in some way, convert that Lead to a Contact or Account.
products:
  - Nonprofit
release: "264"
---
# Why and How to Use Leads

Leads are more temporary than Contacts. Use Leads to record that someone may be interested in interacting with your organization. Once you're confident the person is going to donate, volunteer, or engage with your organization in some way, convert that Lead to a Contact or Account.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Watch the Nonprofit Salesforce How-To Series video: [Why and How to Use Leads](https://www.youtube.com/watch?v=TdvU51ogQ-Y)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note This article was written at the 2017 NPSP Sprint in Baltimore by these amazing community members: Justin Barss, Billy Daly, Lynda En, Maggie Epps, Cori O'Brien Paluck, Beth Saunders, Samantha Shain, Tim Weeks. A special thank you to Cori O'Brien Paluck for leading the group effort.

- **[What is a Lead and How Does it Work?](https://help.salesforce.com/s/articleView?id=sfdo.npsp_why_and_how_to_use_leads.htm&release=264.0.0&type=5)**  
    Nonprofits can use Leads to document an expression of interest for any number of interactions, especially when there is a clear goal to qualify the interest before creating other records like a Contact. Defining a clear Lead process can help you collect data and convert the data into other records at the click of a button.
- **[Leads vs. Contacts](https://help.salesforce.com/s/articleView?id=sfdo.npsp_why_and_how_to_use_leads.htm&release=264.0.0&type=5)**  
    We mentioned that Leads are typically used to qualify interest before creating a Contact, but you might still be wondering when to use one over the other. Think of it this way: Leads are more temporary than Contacts. Use Leads to record that someone may be interested in interacting with your organization in some way.
- **[When to Use Leads (Examples)](https://help.salesforce.com/s/articleView?id=sfdo.npsp_why_and_how_to_use_leads.htm&release=264.0.0&type=5)**  
    Here are some common examples of how an org might use Leads. We also outlined at a high level what you'll need to set up in Salesforce if you'd like to use Leads in a similar way.

## What is a Lead and How Does it Work?

Nonprofits can use Leads to document an expression of interest for any number of interactions, especially when there is a clear goal to qualify the interest before creating other records like a Contact. Defining a clear Lead process can help you collect data and convert the data into other records at the click of a button.

Traditionally, a Lead represents a sales prospect (a person or organization) that expresses interest in the goods or services a company offers.

From a standard Salesforce point of view, a Lead is a record that collects data about a prospect before you're sure that the person will have a lasting relationship with your organization. Leads in Salesforce have loads of built in functionality including field mapping, ownership auto-assignment, and the ability to convert to a Contact, Account, and Opportunity once you want to fully integrate them with the rest of your data. Also, the native Lead conversion process can be extended to trigger the creation of a custom object using Salesforce automation.

You don't have to be a money-making company to find Leads useful! Read on to discover some common use cases that can help you decide if Leads are right for your organization.

## Leads vs. Contacts

We mentioned that Leads are typically used to qualify interest before creating a Contact, but you might still be wondering when to use one over the other. Think of it this way: Leads are more temporary than Contacts. Use Leads to record that someone may be interested in interacting with your organization in some way.

In addition, Leads are also a safe way to capture interest from your website while making sure you're not getting duplicate or spam records.

Once you feel confident the person is going to donate, volunteer, or engage with your organization in some way. [convert that Lead to a Contact](https://help.salesforce.com/s/articleView?id=sfdo.npsp_convert_a_lead_to_a_contact.htm&release=264.0.0&type=5 "The Nonprofit Success Pack includes a Lead conversion utility that provides specialized functionality to convert a Lead to a Contact.") (or Account).

## When to Use Leads (Examples)

Here are some common examples of how an org might use Leads. We also outlined at a high level what you'll need to set up in Salesforce if you'd like to use Leads in a similar way.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_tip.png)

Tip Web-to-Lead forms are your friend. They are a simple form that can be embedded right on your website and they don't require any custom field mapping. You can also use third-party form tools for your more complex forms, which handle duplicates and multiple object touches a bit better.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_tip.png)

Tip On Web-to-Lead forms, the "Company" field is required. When you're collecting data for individuals, you can include instructions to enter "Self" in the company field. Code in the Lead Conversion Visualforce page handles creating a Household Account for the new Contact if the Company is "Self", "Individual" or an exact match of the Lead's First/Last Name.

- **[Example 1: Organization Selling a Product](https://help.salesforce.com/s/articleView?id=sfdo.npsp_why_and_how_to_use_leads.htm&release=264.0.0&type=5)**  
    An organization working for racial justice is selling Black Lives Matter t-shirts to the community. A neighbor who wants to put in a large order fills out a general Contact Us Form on the organization's website, requesting information about bulk discounts. This request is recorded as a Lead. Once the organization confirms that the neighbor's interest is genuine, they convert the Lead to a Contact, Account, and Opportunity, and get that order out!
- **[Example 2: Organization Recruiting Volunteers](https://help.salesforce.com/s/articleView?id=sfdo.npsp_why_and_how_to_use_leads.htm&release=264.0.0&type=5)**  
    An organization has strict guidelines for volunteers to participate in certain programs. The volunteer roles may require specific skills, certifications, or other prerequisites (such as background checks or security clearance). The org needs to understand how many applicants do not pass these tests, and who is currently in the qualification process.
- **[Example 3: Organization Researching Potential Donors](https://help.salesforce.com/s/articleView?id=sfdo.npsp_why_and_how_to_use_leads.htm&release=264.0.0&type=5)**  
    An organization is collecting wealth data for prospective major donors who are identified through Board member referrals, demographic-based search, or other external means. Before adding these prospects to existing donor (Contact) records, the org wants to ensure they meet the engagement level criteria.
- **[Example 4: Determining if People are Qualified to use an Organization's Services](https://help.salesforce.com/s/articleView?id=sfdo.npsp_why_and_how_to_use_leads.htm&release=264.0.0&type=5)**  
    People may call in, email, fill out a web form, or walk into a center looking for more information. Perhaps the organization can't provide services to the individual (for qualification reasons) or they lack resources that the person needs, but the organization is able to track the area of the constituent's need and refer them to another organization. Board members need to know where the unmet needs are to help with budgeting and strategy, and to communicate referrals to partner organizations.

### Example 1: Organization Selling a Product

An organization working for racial justice is selling Black Lives Matter t-shirts to the community. A neighbor who wants to put in a large order fills out a general Contact Us Form on the organization's website, requesting information about bulk discounts. This request is recorded as a Lead. Once the organization confirms that the neighbor's interest is genuine, they convert the Lead to a Contact, Account, and Opportunity, and get that order out!

With this process, the organization can report on number of t-shirt inquiries, as well as how many of those inquiries turn into actual sales.

To set up a similar process in your org:

1. [Create a Web-to-Lead form](https://help.salesforce.com/articleview?id=setting_up_web-to-lead.htm) and embed it on your website as a Contact Us form. This is a great way to capture interest about your product or service.
2. Create and map custom fields:
    - [Create custom fields](https://help.salesforce.com/articleview?id=adding_fields.htm) to track information particular to your products or services, such as t-shirt size.
    - [Map custom and standard Lead fields](https://help.salesforce.com/s/articleView?id=sfdo.npsp_convert_a_lead_to_a_contact.htm&release=264.0.0&type=5 "The Nonprofit Success Pack includes a Lead conversion utility that provides specialized functionality to convert a Lead to a Contact.") to corresponding fields on Contact, Account, and Opportunity. .
3. [Report on Lead conversion](https://help.salesforce.com/articleview?id=000175908&language=en_us&type=1). Use standard Salesforce reports to report on how many inquiries turn into actual sales.

### Example 2: Organization Recruiting Volunteers

An organization has strict guidelines for volunteers to participate in certain programs. The volunteer roles may require specific skills, certifications, or other prerequisites (such as background checks or security clearance). The org needs to understand how many applicants do not pass these tests, and who is currently in the qualification process.

The org can use Leads to track the applicant through the qualification process. Once the applicant is qualified, they can convert the Lead into a Contact.

To set this up in your org:

1. [Create a Web-to-Lead form](https://help.salesforce.com/articleview?id=setting_up_web-to-lead.htm) and embed it on your website. This is the form that applicants can fill out to express interest in volunteering with your company.
2. Set up your Lead statuses. Web-to-Lead forms are a great way to capture volunteer interest, but they also introduce a bunch of new Leads. You can use Lead Statuses to organize these new Leads.
3. Create a [Lead Dashboard](https://admin.salesforce.com/3-reports-marketers-will-love) to monitor applicants through the different stages of qualification.

### Example 3: Organization Researching Potential Donors

An organization is collecting wealth data for prospective major donors who are identified through Board member referrals, demographic-based search, or other external means. Before adding these prospects to existing donor (Contact) records, the org wants to ensure they meet the engagement level criteria.

If they meet the criteria, [the Lead is converted to a Contact or Account](https://help.salesforce.com/s/articleView?id=sfdo.npsp_convert_a_lead_to_a_contact.htm&release=264.0.0&type=5 "The Nonprofit Success Pack includes a Lead conversion utility that provides specialized functionality to convert a Lead to a Contact."), and the information is handed off to the org's Development Officer.

To set this up in your org:

1. [Create custom fields](https://help.salesforce.com/articleview?id=adding_fields.htm) that your NPO uses to qualify prospects. Once the Lead is converted, you can [map these Lead fields](https://help.salesforce.com/articleview?id=customize_mapleads_guidelines.htm) to the fields on the subsequently created Contact, Account, or Opportunity record.
2. [Create Assignment Rules](https://help.salesforce.com/articleview?id=customize_leadrules.htm&type=0) to automatically assign new Leads to users in your company, and notify them when a new Lead is created and assigned to them.
3. [Create Queues](https://help.salesforce.com/articleview?id=queues_overview.htm) of multiple users in your org who can manage Leads. That way when staff are going on vacation, you can assign Leads to the Queue.
4. [Create an Engagement Plan](https://help.salesforce.com/s/articleView?id=sfdo.npsp_create_and_manage_engagement_plans.htm&release=264.0.0&type=5 "Use Engagement Plans to automatically create a series of predefined tasks to support donor prospecting, stewardship, and moves management.") and assign it to your Leads. Engagement Plans are predetermined sets of tasks that you can use to follow up on and engage with a Lead.

### Example 4: Determining if People are Qualified to use an Organization's Services

People may call in, email, fill out a web form, or walk into a center looking for more information. Perhaps the organization can't provide services to the individual (for qualification reasons) or they lack resources that the person needs, but the organization is able to track the area of the constituent's need and refer them to another organization. Board members need to know where the unmet needs are to help with budgeting and strategy, and to communicate referrals to partner organizations.

To set this up in your org:

1. [Create a Web-to-Lead form](https://help.salesforce.com/articleview?id=setting_up_web-to-lead.htm) and embed it on your website. People who come to your website can use this form to inquire about resources or services.
2. [Create custom fields](https://help.salesforce.com/articleview?id=adding_fields.htm) to track the areas/services/resources that people are inquiring about. You can also create a lookup field so that you can track the Account(s) you're referring people to.
3. Create reports to track inquiries that have and have not been converted (grouped by area).