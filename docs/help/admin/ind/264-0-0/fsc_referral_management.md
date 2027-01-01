---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54a33027918d95536da23b73936a53140260c9b4e31a779c8d79e2dad92303c4
title: Intelligent Referral Management for Financial Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_referral_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa06efb37f4962879300b661c5f12f77abc296f9d57023ef053b877f3c6bb140
description: Referral Management for Financial Services is a structured workflow that enables client-facing employees to capture, route, and act on referral opportunities directly within Salesforce. Use dynamic intake forms to collect referral information through a guided and structured experience. Automatically route referrals to the right specialist by using declarative assignment rules. Create referrals directly from a meeting playbook to capture client needs while the context is still fresh.
products:
  - Financial Services
release: "264"
---
# Intelligent Referral Management for Financial Services

Referral Management for Financial Services is a structured workflow that enables client-facing employees to capture, route, and act on referral opportunities directly within Salesforce. Use dynamic intake forms to collect referral information through a guided and structured experience. Automatically route referrals to the right specialist by using declarative assignment rules. Create referrals directly from a meeting playbook to capture client needs while the context is still fresh.

In financial services, referrals convert at higher rates than standard online leads. However, most institutions lose these opportunities to informal processes like emails and spreadsheets.

Use Referral Management to:

- Connect client-facing employees with specialists across lines of business to capture cross-sell and upsell opportunities.
- Replace informal referral processes, such as emails or verbal handoffs, with a structured, trackable, platform-native workflow.
- Design dynamic, line-of-business-specific intake forms that guide users through referral submissions in minutes.
- Automatically route referrals to the right specialist by using declarative assignment rules without any code.
- Capture referrals immediately after client meetings directly from a meeting playbook, while interaction details are still fresh.

Referral management involves four key personas, each playing a distinct role in the referral lifecycle, from configuring the intake experience to capturing, routing, and acting on referral opportunities.

- Referral Admin: Creates and manages referral intake configurations, designing the steps, sections, fields, and conditional logic that determine how intake forms are presented to users. The admin also sets up assignment rules and defines their evaluation order so that every submitted referral automatically routes to the right specialist. When business rules change, such as a new line of business being added or routing criteria being updated, the admin updates the configuration in Setup without writing a single line of code.
- Referrer (Pitcher): The Referrer, also known as the pitcher, is a client-facing persona, such as a branch banker, relationship manager, or service representative who identifies a financial need during a client interaction and initiates a referral to connect the client with the right specialist.
- Referred Party: An individual or business entity whose financial need is at the center of the referral. This could be an existing client seeking a new product, such as a home loan, investment account, or business line of credit, or a new prospect being introduced to the organization through a trusted relationship.
- Receiver (Catcher or Provider): The receiver is a specialist who receives and acts on an assigned referral. They’re typically specialized professionals, such as mortgage advisors, licensed wealth advisors, or insurance underwriters. When a referral is routed to receivers, they have full visibility into the client's details, financial need, and referral context, enabling specialists to engage the client with full context of their financial need and referral details. They can also view assigned referral opportunities on the Agentic Advisor home page.

To get started with Referral Management, assign required permissions, and create an intake configuration in Setup.

- **[Referral Management Overview](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_overview.htm&release=264.0.0&type=5)**  
    Learn about the key components of Referral Management in Financial Services, such as referral intake configurations and assignment rules. Discover how a referral intake configuration renders dynamic intake form at runtime to guide users through the referral submission process.
- **[Get Started with Intelligent Referral Management](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_usecase.htm&release=264.0.0&type=5)**  
    Discover how Intelligent Referral Management transforms the way wealth advisors refer clients to specialists, replacing manual email handoffs with a guided, automated process.
- **[Editions and Permissions for Referral Management](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_editions_permissions.htm&release=264.0.0&type=5)**  
    Review the supported products, editions, and permissions for Intelligent Referral Management. Then learn how your product handles permissions and how to assign them.
- **[Assign Object Permissions for Referral Management](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_assign_object_permissions.htm&release=264.0.0&type=5)**  
    To set up and configure Referral Management in your Salesforce org, assign the required object permissions.
- **[Set Up Referral Management for Financial Services](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_setup.htm&release=264.0.0&type=5)**  
    Set up Referral Management to give your organization a streamlined, intelligent referral experience. Enable org preferences to activate dynamic intake forms and automatic referral routing, create referral intake configurations to design guided, line-of-business-specific intake forms, and configure assignment rules to ensure every referral reaches the right specialist automatically.
- **[Create Referrals for Financial Services](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_create_referral.htm&release=264.0.0&type=5)**  
    Create a referral to connect a client's financial need with the right specialist. You can create a referral from a list view, a record page, or the Post-Meeting Follow-Up tab in a meeting playbook to capture client needs immediately after a meeting.
- **[Convert a Referral](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_convert_referral.htm&release=264.0.0&type=5)**  
    Move a qualified referral into your sales pipeline by converting it into an account, contact, opportunity, or lead. Carry prospect details and referrer context forward automatically to eliminate manual data re-entry and prepare downstream teams for immediate client outreach.

#### See Also

- [_Salesforce Help:_ Use Run My Day](https://help.salesforce.com/s/articleView?id=ind.fsc_runmyday_navigate.htm&language=en_US)