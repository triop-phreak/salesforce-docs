---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2564acd593b75dc0cadd475e0ffa009ee037f886ec51aa8dafc379ec377306f8
title: Where Is the Eligibility Framework Used? (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_where_is_the_eligibility_framework_used__83123.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_where_is_the_eligibility_framework_used__83123.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 051c06281c3848f7e43e6817a20d3b680ed3769b5cf03f856e216eb798109aed
description: When your Multiplay Subscription Management org is created, the eligibility framework is set up and used by default. In Multiplay Subscription Management, the following workflows call the eligibility framework Integration Procedure. In almost all these workflows, the eligibility framework is called twice. First, an initial check is performed to verify the account status and the user's role. Next, service eligibility checks or cross order checks are performed to verify if the requested action can be carried out.
products:
  - Communications
release: "264"
---
# Where Is the Eligibility Framework Used? (Managed Package)

When your Multiplay Subscription Management org is created, the eligibility framework is set up and used by default. In Multiplay Subscription Management, the following workflows call the eligibility framework Integration Procedure. In almost all these workflows, the eligibility framework is called twice. First, an initial check is performed to verify the account status and the user's role. Next, service eligibility checks or cross order checks are performed to verify if the requested action can be carried out.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

- Workflow: Buy Add-On
    
    - OmniScript: SFI-BuyAddOn
- Workflow: Explore and Join
    
    - OmniScript: SFI-CheckoutAndJoin
- Workflow: Manage Features
    
    - OmniScript: SFI-ManageFeatures
- Workflow: Manage Lost or Stolen Device or SIM
    
    - OmniScript: SFI-ManageLostandStolenDeviceorSIM
- Workflow: Number Change Request
    
    - OmniScript: SFI-ChangeNumber
- Workflow: Request SIM Replacement
    
    - OmniScript: SFI-SIMReplacement
- Workflow: Request SIM Unlock Code
    
    - OmniScript: SFI-RequestSIMUnlockCode
- Workflow: Top-Up Cash Balance
    
    - OmniScript: SFI-CashTopUp
- Workflow: Top-Up Via Voucher
    
    - OmniScript: SFI-VoucherTopUp