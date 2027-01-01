---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e9ab0d2106bdd7f33685241d4fbc122d9e417c66482a7e398f613c7a62d69a8
title: Planning Your Leads Implementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/leads_plan_implementation.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.leads_plan_implementation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff32f71c7ffefbd72144817c28a5df692e2379029db239a70a74e3c766961f31
description: Before you set up lead management, answer these questions to make sure that you have the information that you need to set up and use leads.
products:
  - Sales Cloud
release: "264"
---
# Planning Your Leads Implementation

Before you set up lead management, answer these questions to make sure that you have the information that you need to set up and use leads.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>,<strong> Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Pro Suite</strong>, and <strong>Developer</strong> Editions with Sales</td></tr></tbody></table>

- [Do you need to customize fields to meet your business needs?](https://help.salesforce.com/s/articleView?id=sales.leads_plan_implementation.htm&release=264.0.0&type=5)
- [What information should be available on leads?](https://help.salesforce.com/s/articleView?id=sales.leads_plan_implementation.htm&release=264.0.0&type=5)
- [Do you want to create email templates for lead assignment rules or auto-response rules, or to send to prospects who are interested in your company?](https://help.salesforce.com/s/articleView?id=sales.leads_plan_implementation.htm&release=264.0.0&type=5)
- [How do you want to route incoming leads?](https://help.salesforce.com/s/articleView?id=sales.leads_plan_implementation.htm&release=264.0.0&type=5)
- [Where are you planning to capture leads?](https://help.salesforce.com/s/articleView?id=sales.leads_plan_implementation.htm&release=264.0.0&type=5)
- [Who should have access to leads?](https://help.salesforce.com/s/articleView?id=sales.leads_plan_implementation.htm&release=264.0.0&type=5)
- [Do you have leads to import into Salesforce?](https://help.salesforce.com/s/articleView?id=sales.leads_plan_implementation.htm&release=264.0.0&type=5)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note If you have Enterprise, Unlimited, or Performance Edition, you can create a complete single copy of your organization in a separate environment, called a sandbox, to test your changes before implementing them in your Salesforce organization. See [Create a Sandbox](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_create.htm&language=en_US).

## Do you need to customize fields to meet your business needs?

Leads in Salesforce have default fields such as Lead Source and Lead Status but you can [customize](https://help.salesforce.com/s/articleView?id=platform.customize_stdfields.htm&type=5&language=en_US) them to help you track your leads better. Also, you can [create custom fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US) to meet your specific business needs.

Consider these suggestions for planning custom fields:

- Customize the Lead Source field. This field indicates the marketing channel used to get the lead. By default, the Lead Source field includes sources like Web, advertisement, and trade show. Your company may generate leads based on other sources, which you can add to the Lead Source field. For example:
    - Email
    - Events
    - Purchased lists of leads
    - Leads captured from your website
- Customize the Lead Status field. This field indicates the state of the lead in the pre-sales process of turning a lead into an opportunity. Some default values for the Lead Status field include Open, Contacted, and Qualified. These values may not match your pre-sales process, so you may want to add other values.
- [Create custom fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US). Salesforce provides standard lead fields, but you’ll likely want to track additional information specific to your business. Create a list of all the attributes you want to track. Then, prepare a list of all the custom fields you need to create for each attribute.
- [Map custom fields](https://help.salesforce.com/s/articleView?id=sales.customize_mapleads.htm&type=5&language=en_US). Salesforce automatically maps standard lead fields to standard account, contact, and opportunity fields when you convert a lead into an account, contact, and opportunity. Custom lead fields can be mapped to custom account, contact, or opportunity fields. Before converting a lead, create the appropriate custom account, contact, or opportunity fields. Then, set the appropriate mapping for the custom lead fields.

## What information should be available on leads?

If you want to make some fields read only or required and hide other fields completely, [customize your lead page layout](https://help.salesforce.com/s/articleView?language=en_US&id=platform.layouts_customize_ple.htm&type=5).

Before customizing your lead page layout, think about how you plan to use it. Here are some things to consider:

- Fields that should be visible
- Fields that should be editable
- Fields that should be required
- Related lists that you want on the lead page layout
- Custom links that you want on the lead page layout

## Do you want to create email templates for lead assignment rules or auto-response rules, or to send to prospects who are interested in your company?

To get started quickly, [create text email templates](https://help.salesforce.com/s/articleView?language=en_US&id=sales.creating_text_email_templates.htm&type=5) using Salesforce merge fields. Merge fields are placeholders for variable text that you want replaced with data from your records.

Determine how many email templates you need. For example, you may need email templates for:

- Reps to use as introductions, company overviews, invitations to events, seminar invitations, or thank you notes
- Capturing leads online by sending email to people who submit forms on your website
- Sending your users a notification when they are assigned a new lead

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note You may want to create folders to organize your email templates and ensure that they are available to the appropriate users.

## How do you want to route incoming leads?

When incoming leads are imported or generated through your website, Salesforce automatically assigns them to users or queues. You can [define assignment rules](https://help.salesforce.com/s/articleView?language=en_US&id=service.creating_assignment_rules.htm&type=5) to ensure the leads go to the right owner.

Consider the following when planning assignment rules:

- How leads will be assigned, for example, based on territory, product interest, or on a lead assignment hierarchy
- If leads will be assigned to users or queues, which allow members of the queue to take ownership of the leads
- The lead attributes that determine how a lead is routed, for example, by geography

## Where are you planning to capture leads?

If you already have a product inquiry page on your website where customers can enter contact information, you can easily customize the HTML and redirect the information to Salesforce using [web-to-lead](https://help.salesforce.com/s/articleView?id=sales.setting_up_web-to-lead.htm&type=5&language=en_US). Or connect [LinkedIn Lead Gen](https://help.salesforce.com/s/articleView?id=sales.leads_linkedin_lead_gen.htm&type=5&language=en_US) advertisements to Salesforce. When prospective customers fill out a form with their information, we convert the data directly to new leads in Salesforce.

Consider the following when planning your web-to-lead or LinkedIn ad implementation:

- Design a default email template that reflects your company brand and messaging to send to people who submit inquiries through your website or an ad.
- Set up auto-response rules that determine when to send custom lead-specific email templates.
- Consider custom lead fields that you want captured.

## Who should have access to leads?

It may be important to your company to limit the visibility of leads. [Select the sharing model](https://help.salesforce.com/s/articleView?id=platform.admin_sharing.htm&type=5&language=en_US) that fits the level of visibility you want.

- Public Read/Write/Transfer: Users can view, edit, and transfer ownership of any record, regardless of owner
- Public Read/Write: Users can view and edit any record regardless of owner, but cannot change the record owner
- Public Read Only: Users can view any record but only edit ones they own
- Private: Only lead owners, their managers, and Salesforce admins have access to view and edit their leads

## Do you have leads to import into Salesforce?

If you have leads that aren't yet in Salesforce, you can import them so that all your leads are in one place. [Importing your lead data into Salesforce](https://help.salesforce.com/s/articleView?language=en_US&id=sales.sales_core_import_csv.htm&type=5) is easy, regardless of what application you use.

Before you import your data from another source:

- Determine if you need to create custom fields to accommodate imported data that isn’t tracked in standard fields.
- Decide if you want to use [assignment rules](https://help.salesforce.com/s/articleView?id=service.creating_assignment_rules.htm&type=5&language=en_US), for example, to auto-assign leads when you import them.