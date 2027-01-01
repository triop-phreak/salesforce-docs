---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a61763df5e52927029a06cca12e0fafe37387999e3a8979cee0d845beceb25d
title: Insurance Property & Casualty Application Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_propertycasualty_application_overview_509004.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_propertycasualty_application_overview_509004.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1c881f60f192de2d06abbefd69dfb77e3fbc659678468bca27f216a3bb235a7
description: The Insurance Property & Casualty Application provides examples of insurance applications for a number of lines of business that property and casualty insurers handle. It also includes the Commercial line of business.
products:
  - Insurance
release: "264"
---
# Insurance Property & Casualty Application Overview

The Insurance Property & Casualty Application provides examples of insurance applications for a number of lines of business that property and casualty insurers handle. It also includes the Commercial line of business.

This application comprises applications, business processes, and portals, that brokers, customer service reps, claims adjusters, and administrators can use to do their jobs. Realistic product models and rating procedures work with complete OmniScripts, Integration Procedures, and LWC-based UIs to create quotes, issue policies, endorse policies, create, and manage claims from filing through closing.

Seed data that comes with the application includes a few pre-created quotes, policies, and claims you can examine as you get started with the application suite.

These applications can help you learn by example how to use Vlocity Insurance to design your own property and casualty insurance experiences.

## Lines of Business

The Property & Casualty Application includes applications for the following lines of business:

- Auto
- Watercraft
- Homeowners
- Business Owners
- Commercial

## Business Processes

Each line of business included in the Property & Casualty Application includes business processes.

[Business Processes Per Line of Business](https://volt.my.salesforce.com/sfc/p/#o0000000ikm8/a/3m000000mhfm/.j6atgwa2kaqjfq.yayrcck_m_4y_mskswooy6g_mgg)

We describe each of these business processes in detail in the Line of Business-specific documentation.

We've updated our business processes to let you move from the Asset object model or the Vlocity Insurance FSC extension object model to the Insurance Policy core object model. Your insurance policy data is stored on standard Insurance Policy objects using standard fields.

## User Personas

We've defined users in the org so you can run through examples of each business process to see how it functions. Each user has access to one or more applications where they work.

Each user persona uses either an application or a portal.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d366434e129">
              <p style="margin-bottom:0;">Persona</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d366434e135">
              <p style="margin-bottom:0;">Application</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d366434e141">
              <p style="margin-bottom:0;">User</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d366434e129 ">
              <p style="margin-bottom:0;">Broker or Agent</p>
            </td>

            <td data-label="Application" class="slds-cell-wrap" style="vertical-align:top;" headers="d366434e135 ">
              <p style="margin-bottom:0;">
                Vlocity Broker Portal</p>
            </td>

            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d366434e141 ">
              <p style="margin-bottom:0;">Larry Sullivan</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d366434e129 ">
              <p style="margin-bottom:0;">End Customer</p>
            </td>

            <td data-label="Application" class="slds-cell-wrap" style="vertical-align:top;" headers="d366434e135 ">
              <p style="margin-bottom:0;">
                Vlocity Customer Portal</p>
            </td>

            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d366434e141 ">
              <p style="margin-bottom:0;">Ernie Newton</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d366434e129 ">
              <p style="margin-bottom:0;">Internal Service Rep, Underwriter</p>
            </td>

            <td data-label="Application" class="slds-cell-wrap" style="vertical-align:top;" headers="d366434e135 ">
              <p style="margin-bottom:0;">
                Vlocity Insurance Console, Vlocity Policy Administration</p>
            </td>

            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d366434e141 ">
              <p style="margin-bottom:0;">Kevin Under</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d366434e129 ">
              <p style="margin-bottom:0;">Claims Adjuster</p>
            </td>

            <td data-label="Application" class="slds-cell-wrap" style="vertical-align:top;" headers="d366434e135 ">
              <p style="margin-bottom:0;">
                Vlocity Claims</p>
            </td>

            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d366434e141 ">
              <p style="margin-bottom:0;">Ed Brown</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d366434e129 ">
              <p style="margin-bottom:0;">Vlocity Admin</p>
            </td>

            <td data-label="Application" class="slds-cell-wrap" style="vertical-align:top;" headers="d366434e135 ">
              <p style="margin-bottom:0;">All applications</p>
            </td>

            <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d366434e141 ">

            </td>

          </tr>
        </tbody>
      </table>

## Applications and Portals

The Property & Casualty Application includes the following applications:

- Vlocity Insurance
    
    For insurance company customer service reps internal to the insurance provider, such as underwriters and reps who directly assist brokers.
    
    In this application, users can create and modify quotes and policies, both via OmniScript flows and the LWC-based Quote UI.
- Vlocity Service Console
    
    For call center representatives who must access and modify customer or policyholder information while working directly with customers.
    
    In this application, the Interaction Launcher fires when a call center rep contacts a customer. The call center rep can see information about the customer and their policy information. The call center rep can have access to walk through endorsement (MTA) and claim FNOL OmniScripts.
- Vlocity Adjuster Dashboard
    
    For Claims Adjusters, who use both the Salesforce features on the Dashboard and the LWC-based Vlocity Adjuster Workbench to work with claims.
- Vlocity Administration
    
    For admins who need access to all the features and functionality of Vlocity Insurance.
    
    This application includes complete access to all components of the Property & Casualty Application Suite.

In addition, these portals are part of the Property & Casualty Application. They’re available out-of-the-box from the unmanaged insurance package and are already set up in your Property and Casualty Application org. Click the name of each portal to see what you can do with it.

- [Digital Broker Self-Service Portal](https://help.salesforce.com/s/articleView?id=ind.insurance_broker_digital_experience_site_644271.htm&release=264.0.0&type=5 "Your network of agents and brokers who sell your insurance products need access to specific features and functions to service their accounts. The Broker Experience site on the Experience Cloud can give them that access.")
    
    Insurance brokers use the Broker portal to quote, sell, create endorsements, and sometimes take initial claims first notice of loss for insurance customers.
- [Digital Policyholder Self-Service Portal](https://help.salesforce.com/s/articleView?id=ind.insurance_policyholder_digital_experience_site_645661.htm&release=264.0.0&type=5 "Give your policyholders access to view and change important information about their account, policies, claims, and billing options with the Policyholder Digital Experience site.")
    
    Policyholders can use this portal to access their own customer data, plus OmniScripts that let them self-serve. Some OmniScripts this portal can make available are Claim FNOL, policy renewal, and policy endorsement (MTA).

## The Most Important Objects

The Property & Casualty Application includes a broad range of Salesforce standard objects and Vlocity custom objects.

For property and casualty insurance, the most important of these objects are:

- Product
    
    This obejct is where admins create product models to rate and sell. All the child specs, child spec attribute configurations and rules, product-level attributes, workflow rules, surcharges, and product details are configured and stored.
- Quote
    
    This object has a LWC-based UI that lets Insurance and Administration users generate and administrate quotes.
    
    The Quote object connects to subobjects, such as Quote Line Item. To learn more about the Quote object, see [Insurance Quote Object Model](https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_quoteobject_model_614266.htm&release=264.0.0&type=5 "We've extended the Salesforce quote data model to store Insurance-specific data in quotes. When Insurance quoting uses the functionality of both Insurance and Salesforce to store all the data associated with that quote.").
- Policies
    
    The Policies object is actually the Salesforce standard Asset object that we've renamed. It contains policy record data.
- Claim
    
    This object has an LWC-based UI that lets Vlocity Administrator, Vlocity Insurance, and Vlocity Adjuster Dashboard work with claims.
    
    This object stores all claim data. It includes subobjects such as Claim Line Items.

## What's Next?

If you don't already have one, get a spin of the Property & Casualty Application org.

After you've got your spin, choose a line of business to dig into, then start looking at the product model, rating procedure, and business processes.

To learn more about a line of business and its contents, see:

- [Insurance Application for Auto Guide](https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_application_for_auto_guide.htm&release=264.0.0&type=5 "The Insurance Application for Property & Casualty includes a fully functioning policy administration and claims system for multi-auto, multi-driver auto insurance.")
- [Insurance Application for Watercraft Guide](https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_application_for_watercraft_guide_513943.htm&release=264.0.0&type=5 "The Insurance Application for Property & Casualty includes a fully functioning policy administration and claims system for marine insurance.")
- [Property Overview](https://help.salesforce.com/s/articleView?id=ind.insurance_property_overview_516395.htm&release=264.0.0&type=5 "The Property line of business provides a fully functional example of Homeowners and Renters product models, rating procedures, and business processes for quoting, issuing, modifying, and canceling policies.")
- [Business Owners Policy Overview](https://help.salesforce.com/s/articleView?id=ind.insurance_business_owners_policy_overview_519688.htm&release=264.0.0&type=5 "The Business Owners line of business gives you a fully functional example of Economy Business, and Superior Business product models, rating procedures, and business processes for quoting and issuing policies.")

- **[Property & Casualty Application Naming and Numbering Conventions Reference](https://help.salesforce.com/s/articleView?id=ind.insurance_p_and_c_app_naming_and_numbering_conventionsreference_509172.htm&release=264.0.0&type=5)**  
    We've created product models, rating procedures, and business processes for you in this Application.
- **[Post-Install Steps](https://help.salesforce.com/s/articleView?id=ind.insurance_post_install_steps_509765.htm&release=264.0.0&type=5)**  
    Before exploring the Property & Casualty Application org, you need to complete a few configuration tasks to make sure you don't run into any glitches while you're doing your thing. This section walks you through all the post-deployment steps that you must complete.
- **[Insurance Application for Auto Guide](https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_application_for_auto_guide.htm&release=264.0.0&type=5)**  
    The Insurance Application for Property & Casualty includes a fully functioning policy administration and claims system for multi-auto, multi-driver auto insurance.
- **[Insurance Application for Watercraft Guide](https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insurance_application_for_watercraft_guide_513943.htm&release=264.0.0&type=5)**  
    The Insurance Application for Property & Casualty includes a fully functioning policy administration and claims system for marine insurance.
- **[Property Overview](https://help.salesforce.com/s/articleView?id=ind.insurance_property_overview_516395.htm&release=264.0.0&type=5)**  
    The Property line of business provides a fully functional example of Homeowners and Renters product models, rating procedures, and business processes for quoting, issuing, modifying, and canceling policies.
- **[Business Owners Policy Overview](https://help.salesforce.com/s/articleView?id=ind.insurance_business_owners_policy_overview_519688.htm&release=264.0.0&type=5)**  
    The Business Owners line of business gives you a fully functional example of Economy Business, and Superior Business product models, rating procedures, and business processes for quoting and issuing policies.
- **[Commissions for Property and Casualty Application](https://help.salesforce.com/s/articleView?id=ind.insurance_t_commissions_for_property_and_casualty_application_521619.htm&release=264.0.0&type=5)**  
    You can now track commissions for agents and insurance products, and gain insight into commissions associated with each stage of the customer journey.
- **[Support Users with the Property and Casualty Application Suite Interaction Launcher and Console](https://help.salesforce.com/s/articleView?id=ind.insurance_support_users_with_the_p_and_c_app_suite_intlauncher_and_console_521722.htm&release=264.0.0&type=5)**  
    Use the Interaction Launcher component with Property & Casualty so that your service agents can quickly access a 360-degree view of a customer.
- **[Claims Dashboards](https://help.salesforce.com/s/articleView?id=ind.insurance_t_claims_dashboards_521983.htm&release=264.0.0&type=5)**  
    Use dashboards to focus on open tasks and claims that need your attention so you can close them quickly.