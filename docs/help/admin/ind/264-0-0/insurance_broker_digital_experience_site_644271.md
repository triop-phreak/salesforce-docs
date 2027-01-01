---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b2d43876ce2d18458a6c3d57df4ad0f976ea068d31f5e4763fbb1122ad51027
title: Broker Digital Experience Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_broker_digital_experience_site_644271.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_broker_digital_experience_site_644271.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8d90338d5d316b3fed3b3a03637636cb648a104b9730ec0ece3205b2fb64a9b
description: Your network of agents and brokers who sell your insurance products need access to specific features and functions to service their accounts. The Broker Experience site on the Experience Cloud can give them that access.
products:
  - Insurance
release: "264"
---
# Broker Digital Experience Site

Your network of agents and brokers who sell your insurance products need access to specific features and functions to service their accounts. The Broker Experience site on the Experience Cloud can give them that access.

We provide you with an Experience template and a set of components to get you started with creating your own Broker Experience site. These are a combination of standard Salesforce Experience components, a few custom components used elsewhere in Vlocity Insurance, plus a number of custom components we've created especially for the Broker Experience site.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

To use the Broker Experience template, you must install the Insurance FSC Unmanaged Package.

You can brand the components with your colors, fonts, logo, and other styles. You can also customize the substance of the components by adding or removing data, changing the data source, adding new elements, and more. To learn how, see Digital Experience Site Component Customization Overview.

After you've customized the components, you can set up your site. To learn how, see Create Your Experience Site.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important

We recommend that you use the Experience Builder to create and save your own custom template for your Broker Experience.

The rest of this topic describes the out-of-the-box Broker Experience site.

## What Agents and Brokers Can Do in the Broker Site

When a broker logs in to the site, they see the Home Page. Out of the box, the Home page looks like this:

![Insurance Broker Digital Experience template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/agentportal_home.png)

Brokers can do the following things on this page:

- See a list of recent quotes
- Sort and filter the list of quotes
- Click any quote name to see its details
    
    The Quote detail page looks like this:
    
    ![The Quote Detail page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/agentportal_quotedetailpage.png)
    
    Brokers can do the following things on this page:
    
    - View the root insurance product for the quote (and any coverages attached to it)
    - View and edit the insured items on the quote
    - View and edit quote details
    - View and edit related records attached to this quote
    - View documents attached to the quote
    - Do any actions available in the Action panel
    - View any rules that have run in the Rules Log panel
    - Move the quote from one state to the next on the colored component above the tabs
- Generate a new quote

## Manage Accounts

A broker can click the Account tab to see and manage their accounts. The Accounts page looks like this:

![Illustrates the Accounts tab on the broker Experience site.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/agentportal_accountpage.png)

Broker can do the following things on this page:

- Sort and filter the list of accounts
- Search for a specific account or accounts
- Click an account to see details
    
    The Account detail page looks like this:
    
    ![Illustrates the Account detail page on the broker Experience site.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/agentportal_accountdetailpage.png)
    
    Brokers can do the following things on this page:
    
    - View quotes attached to this account
    - View policies attached to this account
    - View account details
    - View related records
    - Do things available on the Actions panel
    - See recent activity for the account on the Account panel

## Create, Update, and Manage Quotes

A broker can click the Quotes tab to see a list of quotes, go to quote details, create new quotes, update and manage existing quotes, and issue policies. The Quote page looks like this:

![Illustrates the Quotes tab on the broker Experience site.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/agentportal_quotepage.png)

Brokers can do the following things on this page:

- Sort and filter the list of quotes
- Search for a specific quote or quotes
- Click a quote to see details
    
    This Quote Detail page is the same page displayed when you click a quote name from the Home page.

## Manage Existing Policies

A broker can click the Policies tab to view, update, and manage existing policies. The Policies page looks like this:

![Illustrates the Policies tab on the broker Experience site.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/agentportal_policypage.png)

Brokers can do the following things on this page:

- Sort and filter the list of policy
- Search for a specific policy or policies
- Click a policy to see details
    
    The Policy detail page looks like this:
    
    ![Illustrates the Policy details on the broker Experience site.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-product/images/agentportal_policydetailpage.png)
    
    Brokers can do things on this page:
    
    - View the root insured item and its coverages
    - View insured items and their coverages
    - Modify the policy
    - View the rules log
    - Move the quote from one state to the next on the colored component above the tabs

## Broker Experience Template

This template includes a number of standard Salesforce Experience components. It also includes some custom-built Vlocity Insurance components.

The following maps show the structure of the Broker Experience template. Here's the Home page and the header and footer component map:

![The broker experience template home page map.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/agentportalmap_toplevelmap.png)

Here's the map of the Account pages:

![The broker experience site template Account page map.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/agentportal_accountmap.png)

Here's the map of the Insurance Policy pages:

![The broker experience site template Insurance Policy page map.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/agentportal_insurancepolicymap.png)

Here's the map of the Quote pages:

![The broker experience site template Quote page map.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/agentportal_quotemap.png)

You can use this structure as the template provides it. Or you can change it to fit your business needs. To learn how to work in the Experience Builder, see [Edit Pages and Components in the Experience Builder](https://help.salesforce.com/articleview?id=experience.community_builder_edit_pages.htm&type=5).

- **[Broker Digital Experience Site Component Catalog](https://help.salesforce.com/s/articleView?id=ind.insurance_broker_digital_experience_site_component_catalog_644436.htm&release=264.0.0&type=5)**  
    The Broker site contains a bunch of components to get you started with providing your brokers with functionality they can use to create quotes, issue policies, and manage policies.