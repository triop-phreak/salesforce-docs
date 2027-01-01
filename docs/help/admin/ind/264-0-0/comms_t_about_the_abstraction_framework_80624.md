---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29a9b59c9cfc174504a5d60382293dd07898271c0a2a1cd30c1e13aa6d80eeb1
title: About the Abstraction Framework (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_about_the_abstraction_framework_80624.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_about_the_abstraction_framework_80624.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bf0f180877c0ad7b1a0d82174ba463f6b9901414909123727175cdbcdf2177f
description: The abstraction framework uses an Integration Procedure to get input from a workflow, query the product model based on that input, and update products, attributes, or fields, as required. In Multiplay Subscription Management workflows, the abstraction framework Integration Procedure is invoked in various workflows from the relevant OmniScripts or Integration Procedures.
products:
  - Communications
release: "264"
---
# About the Abstraction Framework (Managed Package)

The abstraction framework uses an Integration Procedure to get input from a workflow, query the product model based on that input, and update products, attributes, or fields, as required. In Multiplay Subscription Management workflows, the abstraction framework Integration Procedure is invoked in various workflows from the relevant OmniScripts or Integration Procedures.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

Since it is built using Integration Procedures, the abstraction framework can also be invoked from Vlocity cards or by using REST API calls. Calls to the abstraction framework can make use of standard Integration Procedure functionality such as the chainable or asynchronous options.

Here's an example of how the abstraction framework can be used in the Multiplay Subscription Management workflow for activating or deactivating a service.

1. The Manage Features workflow invokes the SFI-ManageFeatures OmniScript.
2. The SFI-ManageFeatures OmniScript calls the AbstractionService Integration Procedure with run option 0 to warm up the abstraction service.
3. The SFI-ManageFeatures OmniScript then calls the AbstractionService Integration Procedure.
4. The AbstractionService Integration Procedure invokes the abstraction framework and passes it the name of the workflow. It specifies the appropriate run option and provides the input required by the abstraction framework to fetch information about the relevant attributes.
5. The abstraction framework returns the list of the relevant attributes and their values. The Integration Procedure passes the information back to the OmniScript.
6. The OmniScript displays the attributes values and the user activates or deactivates services as required.
7. The OmniScript calls the AbstractionService Integration Procedure once more and passes it the updated attributes and values.
8. The AbstractionService Integration Procedure again invokes the abstraction framework and passes it the name of the workflow and the list of the modified attributes along with the values that should be set for each modified attribute. It also specifies the appropriate run option that is used to set the attributes.
9. The OmniScript displays the appropriate success messages and the workflow ends.