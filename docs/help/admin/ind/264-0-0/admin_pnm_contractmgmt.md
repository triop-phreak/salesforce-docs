---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb06f87dcf09e66c529709a358552affc388acf82d522d9e3729008616913b10
title: Set Up Povider Network Contract Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_pnm_contractmgmt.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_pnm_contractmgmt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da0ee367f8b5d6d46241e09e943df228269e74b22d63019f2e5009e358574c94
description: Contract management plays a significant role in provider networks. An effective contract management system ensures that contracts have the right payments, providers are held accountable for care outcomes, and clinicians work towards qualitative, patient-centric care. It involves defining appropriate, agreed-upon payment terms so that payers, providers, and provider groups can focus on care coordination and health management.
products:
  - Health
release: "264"
---
# Set Up Povider Network Contract Management

Contract management plays a significant role in provider networks. An effective contract management system ensures that contracts have the right payments, providers are held accountable for care outcomes, and clinicians work towards qualitative, patient-centric care. It involves defining appropriate, agreed-upon payment terms so that payers, providers, and provider groups can focus on care coordination and health management.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Provider Network Management is available in Enterprise and Unlimited editions of Health Cloud provisioned with the Health Cloud Provider Network Management Add-On license.

Contracts can exist between:

- Payers and provider groups
- Payers and providers
- Provider groups and providers

With providers, there are different levels of contractual terms. Within contracts, there are also varying terms and conditions for different provider relationships and specialties.

- Participating providers (specialists or consultants) in the organization network agree to the contracted payment terms and conditions, including reimbursement structures. They’re considered In-network providers; when members access healthcare services from these providers, there’s cost reduction and savings.
- Non-participating providers don’t participate in the organization network and aren’t bound by the reimbursement structures and negotiated terms applicable for participating providers. They’re considered Out-of-network providers.

These are some of the main contract payment types that the healthcare industry supports:

Fee-for-Service

Healthcare providers are paid a negotiated amount for each service they perform. The amounts are based on the comprehensive fee schedule definition set up by Centers for Medicare and Medicaid Services (CMS). Example: patient visits.

Category-Based Payment

Healthcare providers are paid based on a defined negotiation for each procedure category that they work on. Example: vaccines.

Percentile-Based Payment

Providers are paid based on the percentile range that the member falls into. Each percentile range has a separate fee, which is determined by factors such as the member's age. For the same service, the provider is paid a different amount for members in the 50th percentile and 75th percentile.

Shared Savings

The payer shares the profit and loss with the provider and provider groups. The payment terms are dependent on the forecasted expenditure and the profit or loss percentage for the defined time period. This payment type is generally seen in an Accountable Care Organization (ACO).

Capitated Payment

Providers are paid a fixed amount per member every month for a fixed set of services. As part of the program, the payer can also decide to withhold some amount and pay it later as a bonus amount based on the performance.

Bundled Payment

Providers are paid for each procedure bundle they work on. Bundles are a group of procedures that are offered together by the provider. Bundled payment is tier-based and can have different prices depending on the services and care offered. Members and payers choose the bundle category that works best for them. Example: Basic, mid, and premium tier.

Preventive Care

Providers are paid a bonus when they reach an agreed-upon target such as reducing the admission or readmission rates by a certain percentage.

- **[Contract Management in Health Cloud](https://help.salesforce.com/s/articleView?id=ind.admin_pnm_contractmgmt_healthcloud.htm&release=264.0.0&type=5)**  
    Health Cloud's comprehensive contract management solution provides payers, providers, and provider groups with a single, integrated system for recording contract information. The ability to find the information they need and manage fee schedules all in one place makes your contracting specialists' jobs easier and ensures faster access to patient care.
- **[Set Up Salesforce Contracts in Provider Network Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_set_up_contracts.htm&release=264.0.0&type=5)**  
    To use Salesforce Contracts with Provider Network Management, you must enable the Salesforce Contracts setting. Then, you must configure some general settings in your Salesforce org.
- **[Configure the Contract Payment Agreements Related List](https://help.salesforce.com/s/articleView?id=ind.admin_pnm_configure_cpa.htm&release=264.0.0&type=5)**  
    Add the Contract Payment Agreements related list to Contract record pages so that your contracting specialist can define the payment terms for a contract.
- **[Configure Custom Payment Agreement Types](https://help.salesforce.com/s/articleView?id=ind.admin_pnm_configure_customcpa.htm&release=264.0.0&type=5)**  
    Give your contracting specialists additional flexibility by providing other payment types. You can configure custom payment types that meet your organization’s business needs and contract specifications.