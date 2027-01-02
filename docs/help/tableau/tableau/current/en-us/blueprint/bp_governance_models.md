---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e59e6fbfd78394fc9f504627154a3de50bda305f832867db639b37000223ae9d
title: Tableau Governance Models
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/blueprint/bp_governance_models.md
canonical_url: https://help.tableau.com/current/blueprint/en-us/bp_governance_models.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d24981a79e1e72e5c159a001706e6a0dab3b8708c1ce7aaffeb83324a5b2851d
description: Blueprint comparison of centralized, delegated, and self-governing models to right-size Tableau governance.
---
[Skip to main content](#main-content)

# Tableau Governance Models

> [!TIP]
> 
> This content is part of Tableau Blueprint—a maturity framework allowing you to zoom in and improve how your organization uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment).

Acknowledging that every organization is different, and every use case is different, varying degrees of governance are required. The data and content governance models can be right-sized and applied to any kind of data regardless of where it falls in the governance spectrum. Establishing three primary governance models—centralized, delegated, and self-governing—provides the flexibility to satisfy the governance needs of most organizations.

Like other Tableau platform management activities, an agile, iterative approach is needed to adapt to new business requirements as user adoption and engagement increase across your organization. Processes will change over time as skills increase and responsibilities are delegated more broadly than the IT organization. Establish governance review points twice a year to continue to evolve the models.

The Data and Content Governance tab in the [Tableau Blueprint Planner](https://mkt.tableau.com/TableauBlueprintPlanner.xlsx) will help you to define your organization's governance models based on information collected in the [Tableau Enterprise Architecture Survey](https://help.tableau.com/current/blueprint/en-us/bp_enterprise_architecture.htm) and [Tableau Data and Analytics Survey](https://help.tableau.com/current/blueprint/en-us/bp_data_analytics_survey.htm). You should establish and document who is responsible and what processes support each area within each model: centralized, delegated, and self-governing.

Using the matrix approach to separate data and content governance and segmenting by the three models, it is easy to mix and match across models. For example, data and content governance may be centralized at the start. Then, after user training, data governance areas may be centralized, but content governance is delegated or self-governing because the data is curated. Similarly, specific areas within data and content governance can be tailored, such as delegated metadata management and centralized security and permissions, to meet your unique requirements. As business users' analytical capabilities grow, more responsibilities can be delegated over time. Once defined, the governance models should be communicated with the user community by publishing them to the enablement intranet. For more information, see [Tableau Enablement Intranet](https://help.tableau.com/current/blueprint/en-us/bp_enablement_intranet.htm).

## Centralized

In a centralized model, IT or another authority owns data access and produces data sources and dashboards for business consumption in a one-to-many manner by a small number of Creators and everyone else as Viewers. Centralized governance is required for maintaining control of highly sensitive data.

Addressing a skills gap among the target audience is another case where centralized management is necessary. You can still provide business users with prepared content to make data-driven decisions while they build their analytical capabilities.

If you are transitioning from a traditional, top-down analytics approach driven by IT or favor a phased delegation of responsibilities to governed self-service, it may be advantageous for IT or a centralized BI team to build the initial use cases across departments, including Certified Data Sources and dashboards.

Over time, as users are encouraged to ask and answer their own questions, the domain of available trusted content will grow organically with the teams and departments, and users will have access to a wider range of analytic content for self-service. To avoid the risk of recreating a "report factory" delivery model, establish goals and dates to evolve beyond the centralized governance model and to begin delegation of responsibilities.

## Delegated

In a delegated governance model, new roles are introduced outside of IT or a central authority. Site Administrators and Data Stewards are identified and may have direct access to sources of data. Content authors have access to certified Published Data Sources to ask and answer their own business questions, while some content consumers are given web authoring capabilities to save derivative content to sandbox projects. Processes to validate, promote, and certify content are introduced but still may be limited. There is increasing collaboration between IT and business users as IT shifts from a provider of reports to an enabler of analytics.

## Self-Governing

In a self-governing model, there is strong collaboration between IT and business users. Certified content and data sources are available, and ad-hoc content is being created regularly by Creators and Explorers. Viewers understand the delineation between certified and ad-hoc, sandbox content states. The process of validation, promotion, and certification is well-defined and well-understood by users of all skill levels. With increasing analytical skills across the organization, the boundaries between the roles of the Modern Analytics Workflow are fluid as users switch from consuming to creating to promoting content with the appropriate level of permissions.