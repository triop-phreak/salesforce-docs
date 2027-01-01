---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8849bbc972181442ed70502b71142ad4d352116132c122d4867cf0feaccbaaa
title: Eligibility Framework in Multiplay Subscription Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_eligibility_framework_in_mobile_subscriptionmanagement_83031.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_eligibility_framework_in_mobile_subscriptionmanagement_83031.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca7a1a256acfc878cde80296e2ea3d9722c91e3132c1486b8cdb5b1e6765f4d2
description: Subscribers can buy add-ons, top up their subscription, or activate and deactivate services only if their account status is active and the corresponding SIM card is not suspended. Other subscriber requests could be subject to other preconditions or rules, which could vary depending on the use case and your business processes.
products:
  - Communications
release: "264"
---
# Eligibility Framework in Multiplay Subscription Management (Managed Package)

Subscribers can buy add-ons, top up their subscription, or activate and deactivate services only if their account status is active and the corresponding SIM card is not suspended. Other subscriber requests could be subject to other preconditions or rules, which could vary depending on the use case and your business processes.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

The eligibility framework allows you to specify and use a complex set of rules to ensure that a requested change is valid. The rules applied by the eligibility framework can be easily customized for different workflows and operations.

- **[About the Eligibility Framework (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_about_the_eligibility_framework_83037.htm&release=264.0.0&type=5)**  
    The eligibility framework allows you to specify and control the set of conditions or rules that must be met in order for a requested update to be permitted. Changes to the eligibility conditions or rules can be made without having to update any of the OmniScripts or Integration Procedures used in the workflows.
- **[Where Is the Eligibility Framework Used? (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_where_is_the_eligibility_framework_used__83123.htm&release=264.0.0&type=5)**  
    When your Multiplay Subscription Management org is created, the eligibility framework is set up and used by default. In Multiplay Subscription Management, the following workflows call the eligibility framework Integration Procedure. In almost all these workflows, the eligibility framework is called twice. First, an initial check is performed to verify the account status and the user's role. Next, service eligibility checks or cross order checks are performed to verify if the requested action can be carried out.
- **[Eligibility Framework Components (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_eligibility_framework_components_83192.htm&release=264.0.0&type=5)**  
    The eligibility framework is implemented using an Integration Procedure, Apex classes, and a calculation matrix. Based on a given input, the eligibiilty framework returns a rule, which is a set of Integration Procedures that must be called to determine the eligibility for the given input.
- **[Customize the Eligibility Framework (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_t_customize_the_eligibility_framework_83220.htm&release=264.0.0&type=5)**  
    As your business processes change and evolve, the checks that you need to perform to validate if an action should be allowed might also change. The eligibility framework allows you to update the checks performed for any workflow, without having to update the core components used in the workflow.