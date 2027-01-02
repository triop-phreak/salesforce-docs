---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ec0dcca640a2c33c999840b3c10329b82df3ec249b5b570a8ec5fdb3353ea35f
title: Move Tableau to the cloud
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/blueprint/bp_move_to_cloud.md
canonical_url: https://help.tableau.com/current/blueprint/en-gb/bp_move_to_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ebe96933191d55860154e1d0b587c266217c8be953fe3f09723190a952c88aa
description: Blueprint guidance on whether and how to migrate from Tableau Server to Tableau Cloud or a public cloud.
---
[Skip to main content](#main-content)

# Move Tableau to the cloud

> [!TIP]
> 
> This content is part of Tableau Blueprint – a maturity framework allowing you to zoom in and improve how your organisation uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-gb/learn/webinars/tableaus-blueprint-self-assessment).

From the beginning, Tableau has helped people see and understand data, no matter how they choose to do so. That philosophy extends to our customers’ deployment strategy. You can host Tableau Server on-premises, host Tableau Server on a public cloud platform (AWS, Google Cloud Platform, Microsoft Azure or Alibaba) or choose a fully-hosted offering, Tableau Cloud (formerly known as Tableau Online). You’re not locked into that choice once you begin your data journey. If your organisation changes its data strategy, Tableau adapts with you.

As cloud adoption has increased, many customers have elected to move Tableau to the cloud. This section outlines the benefits of migration, key factors to evaluate your ability to migrate, and guidelines and key resources to help you complete a migration. These considerations are different depending on whether you would like to move Tableau Server to a public cloud or if you would like to transition from Tableau Server to Tableau Cloud.

\*Please note that this section is specifically created for customers who have an existing deployment and are considering changing their deployment method. New customers can skip past these considerations and learn more about [Tableau platform architecture](https://help.tableau.com/current/blueprint/en-gb/bp_server_architecture.htm).

BEST PRACTICE RECOMMENDATION:

Platform migration provides a unique opportunity to optimise your environment. Many customers choose to take this time to evaluate these areas to ensure the best user experience:

- Removing stale content ([Tableau Server](https://help.tableau.com/current/server/en-gb/adminview-stale-content.htm) | [Tableau Cloud](https://help.tableau.com/current/online/en-gb/adminview-stale-content.htm))
- [Governance in Tableau](https://help.tableau.com/current/blueprint/en-gb/bp_governance_in_tableau.htm)
- [Hardware platform](https://help.tableau.com/current/blueprint/en-gb/bp_hardware_platform.htm) and Tableau Server topology, if migrating Tableau Server to a public cloud
- [Addressing performance](https://www.tableau.com/en-gb/blog/how-improve-dashboard-load-times-people-and-processes) issues

## Considerations for migrating from Tableau Server to Tableau Cloud

Many organisations are strategically moving to fully hosted software-as-a-service (SaaS) offerings to increase their agility and focus on analysing data instead of managing infrastructure. Migrating your on-premises or public cloud version of Tableau Server to fully hosted Tableau Cloud can offer many benefits, including:

- Significant reduction in hardware and infrastructure complexity and cost
- Reduction in administrative overhead and expense
- Automatic software updates. Tableau Cloud is always running the latest version of Tableau.
- Consistent performance and scalability: No matter your user load or workbook complexity, Tableau Cloud automatically adapts and scales without any customer administrative requirements
- Positioned for the future of data analytics and visualisation, which will be available immediately after it’s released (Tableau GPT and Tableau Pulse being prime examples)

There are two general areas of consideration when contemplating a move from Tableau Server to Tableau Cloud:

- Should you migrate?
- If so, how do you migrate?

Before making your decision, [contact your Tableau account team](https://www.tableau.com/en-gb/about/contact). They will work with you to identify the best option for your organisation and can assist with migration planning.

### Should you migrate from Tableau Server to Tableau Cloud?

The majority of Tableau customers will find that Tableau Cloud meets their needs. To help determine if migrating from Tableau Server to Tableau Cloud is not presently appropriate for your organisation, consider the following:

- Information security compliance
- Data source type/location
- User authentication
- Custom repository views
- Tableau Licensing
- Tableau Server deployment complexity

#### Information security compliance

While Tableau Cloud conforms to [a large complement of standard information security standards](https://compliance.salesforce.com/en/services/tableau), two specific areas of compliance are currently unsupported:

- Federal Risk and Authorization Management Program (FEDRAMP)
- Payment card industry (PCI)

If you’re currently complying with these standards with your existing Tableau Server implementation, you’re not presently a candidate for Tableau Cloud migration. Also, Tableau Cloud is presently hosted on Amazon Web Services. While Tableau is fully responsible for the staging, performance and infrastructure that supports Tableau Cloud, some customers may have policies in place that prevent using Amazon-hosted products. In this case, you’re not presently a candidate for Tableau Cloud migration.

Ask your Tableau account team to inform you when additional Tableau Cloud options are announced that mitigate these limitations.

#### Data source type/location

Because Tableau Cloud is an entirely internet-based SaaS product, connecting to your data sources may require special consideration. Tableau Cloud can connect directly if you’re accessing internet-based data sources (such as Snowflake or Databricks). Connecting Tableau Cloud to on-premises data sources (as you may have done with Tableau Server) must be accomplished securely across the internet, typically by installing the [Tableau Bridge](https://help.tableau.com/current/online/en-gb/qs_refresh_local_data.htm) product within your network. While Tableau Cloud supports the vast majority of common data sources, there are a few limitations. As part of your evaluation for migration, consult [supported data sources and data source limitations](https://help.tableau.com/current/online/en-gb/to_sync_local_data.htm) to ensure your data sources are compatible with Tableau Cloud. And, if you’re extensively using server-based Tableau Prep Flows with on-premises data sources, you’ll need to consider whether a migration will be feasible, as Tableau Bridge doesn’t presently support Prep flows. You may be able to make use of [this workaround](https://kb.tableau.com/articles/howto/how-to-run-tableau-prep-conductor-flows-with-on-premises-data-in-tableau-cloud?lang=en-gb), but should evaluate how much this may impact a possible migration to Tableau Cloud.

#### User authentication

Users must individually authenticate on Tableau Cloud, just as Tableau Server users do (Tableau Cloud doesn’t support a non-authenticated “Guest” user). Because Tableau Server is hosted within a private network, [authentication options](https://help.tableau.com/current/online/en-gb/security_auth.htm) may need to be modified when migrating. For example, if you’re authenticating Tableau Server users via on-premises Microsoft Active Directory, you’ll need to consider an alternative cloud-based authentication method, such as Azure AD via SAML.

#### Tableau Cloud multi-factor authentication requirement

Your data security is a very high Tableau priority. As such, [multi-factor authentication (MFA)](https://help.tableau.com/current/online/en-gb/to_security_mfa.htm) is required with Tableau Cloud. Tableau with MFA authentication is an option if you won’t be choosing an external [single sign-on identity provider](https://help.tableau.com/current/online/en-gb/security_auth.htm) that supports MFA.

#### Custom repository views

Tableau Server provides the ability to design custom administrative visualisations via the PostgreSQL repository database connector. If you have used this feature, it will not be directly compatible with Tableau Cloud, as the Tableau Cloud repository database is not directly accessible.

Tableau Cloud’s alternative is [Admin Insights](https://help.tableau.com/current/online/en-gb/adminview_insights_manage.htm), a Tableau Cloud-only project that is pre-populated with [carefully curated data sources](https://help.tableau.com/current/online/en-gb/adminview_insights.htm#explore-the-data-sources) and a pre-built workbook of your site's data. Just like the repository of Tableau Server, you can create custom workbooks with this data to better [measure your Tableau user engagement and adoption](https://help.tableau.com/current/blueprint/en-gb/bp_measure_user_engagement.htm).

With Advanced Management, you’ll also have access to [Activity Log](https://help.tableau.com/current/online/en-gb/activity_log_overview.htm), which provides details on specific events that happen in your site. You’ll have greater insight on what happens in Tableau Cloud to understand things like permission-related changes to ensure access is properly granted on your site.

#### Tableau Licensing

If you’ve been using Tableau Server for some time, you may be using legacy licensing and pricing models, such as CPU core licensing and guest user access. Tableau Cloud, however, only uses role-based subscription licensing. If you’re on a previous licensing model, please contact your Tableau account team to convert your licensing to a role-based subscription. For more information, see [Tableau licence management](https://help.tableau.com/current/blueprint/en-gb/bp_license_management.htm).

External analytics deployments can also leverage our [usage-based licensing model](https://www.tableau.com/en-gb/blog/usage-based-licensing-scale-embedded-analytics-more-flexibility) to scale insights outside your organisation in a more scalable, agile and cost-effective way.

#### Complex Tableau Server environment

If you have utilised Tableau Server’s extensibility and expandability capabilities to support a complex environment (for example, many server sites, a complex project/content/permission model, a large number of Tableau Server nodes or extensive embedding of Tableau Server content into other applications), discuss the applicability of Tableau Cloud with your Tableau account team. You may find that the benefits of a fully-hosted Tableau Cloud environment provide the scale and performance you’ve come to expect without the complexity required to maintain your existing infrastructure. Alternatively, you may discover that you will be best suited to maintain your current Tableau Server environment. Your account team may recommend that you engage [Tableau Professional Services](https://www.tableau.com/en-gb/resources/teams-organizations/professional-services) to conduct a thorough evaluation of your environment and recommend the best approach to migrating to Tableau Cloud.

### How do you migrate from Tableau Server to Tableau Cloud?

After evaluating the presented considerations, you’ve decided to migrate from Tableau Server to Tableau Cloud. Great! But how do you migrate? Generally, depending on the size and complexity of your Tableau Server environment, there are two directions available for migration:

- Self-migrate to Tableau Cloud
- Engage Tableau Professional Services or a Migration Partner

#### Self-migrate to Tableau Cloud

The size and complexity of your Tableau Server environment will determine if self-migration is a viable option for you. Each Tableau Server installation is unique, and you’ll ultimately need to determine if a self-migration is appropriate (your Tableau account team can help you decide).

Self-migration may be appropriate if:

- Your Tableau Server supports no more than 100-150 users
- You have a simple project/permissions structure (generally speaking, no more than 20-25 projects/nested projects and simple permissions with a small number of user groups)
- Your data sources are easily accessible by Tableau Cloud (either directly or via Tableau Bridge)
- You maintain a relatively small amount of content (generally, no more than 50 workbooks, data sources and other content items)
- You aren’t using multiple sites
- You have an available technical resource comfortable with the migration process

If this doesn’t sound like your Tableau Server deployment, we recommend skipping down to “Engage Tableau Professional Services or a Migration Partner”.

Because migrating from Tableau Server to Tableau Cloud isn’t as simple as creating a Tableau Server backup file and restoring it to another server, you’ll need to start with a good understanding of the migration process. The first step is determining what content to migrate. The best starting place: [identifying stale content](https://help.tableau.com/current/server/en-gb/adminview-stale-content.htm). If you’re not using workbooks or data sources, you probably won’t need to migrate them.

The [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-gb/emg_intro.htm) is your roadmap to self-migration. Specifically designed to guide you step by step through the process, you’ll want to consult this document as soon as you consider self-migration. You’ll immediately know the scope and effort required to migrate your particular Tableau Server environment. This guide breaks down the migration process into a logical, organised process:

- Plan Your Migration
- Create and Configure a Tableau Cloud Site
- Migrate Data Sources and Workbooks to Tableau Cloud
- Recreate Refresh Schedules for Tableau Cloud
- Configure Permission and Content Access for Migrated Users
- Add Remaining Users to Tableau Cloud
- End-User Migration Checklist

The most appropriate people you’ll designate to self-migrate will probably be those most familiar with your existing Tableau Server environment: perhaps a Tableau Server administrator or a third-party consultant you originally engaged to install and maintain your Tableau Server environment. They should consult the Manual Migration Guide and plan the migration process accordingly.

#### Engage Tableau Professional Services or a Migration Partner

We strongly recommend engaging [Tableau Professional Services](https://www.tableau.com/en-gb/resources/teams-organizations/professional-services) or one of our [experienced partners](https://www.tableau.com/en-gb/solutions/tableau-migration) for more complex Tableau Server environments, or if you don’t have ready access to appropriate technical resources.

Because this is a one-time effort that benefits from specialist knowledge, most customers with more complex deployments opt to maximise time-to-value by utilising Tableau’s experts and our trusted partners. Our experience in the process has helped customers migrate confidently in a more clearly defined timeframe. Your Tableau account team can provide you with details on Tableau Professional Services options or refer you to a trusted Migration Partner.

## Considerations for migrating Tableau Server to a public cloud

Tableau Server was originally intended as (and is often referred to as) an on-premises product, originally intended to be installed within your own network behind your corporate firewall. But the advent of cloud computing gives Tableau Server customers additional options. As opposed to the Software-as-a-Service (SaaS) model of Tableau Cloud, there is the Infrastructure-as-a-Service (IaaS, or often referred to as public cloud) model (arguably pioneered by Amazon Web Services). This hybrid model, sitting between traditional on-premises and fully hosted SaaS options, provides the ability to offload on-premises hardware and infrastructure requirements, while maintaining the complete flexibility and customisability you’ve come to expect from your on-premises Tableau Server.

If you are considering migrating your on-premises Tableau Server to a [supported public cloud](https://help.tableau.com/current/server/en-gb/ts_tableau_server_cloud_overview.htm), this section is for you. If you are a new customer just starting your Tableau journey and don’t presently have Tableau Server running in your own environment, consult [Tableau Platform Architecture](https://help.tableau.com/current/blueprint/en-gb/bp_server_architecture.htm) and [Tableau Cloud](https://help.tableau.com/current/online/en-gb/to_get_started.htm) as you consider a destination for your new Tableau environment.

If you are planning to migrate Tableau Server from an on-premises deployment to a deployment hosted in a public cloud, you will need to consider five areas:

- The migration process
- Architecture
- Networking
- Data connectivity
- Tableau licensing

Because considerations and services differ depending on the public cloud provider, general language is used to describe these services and processes. Refer to your provider’s documentation for information on how best to manage their services.

Your Tableau account team is ready to help you with your migration. They may recommend that you engage [Tableau Professional Services](https://www.tableau.com/en-gb/resources/teams-organizations/professional-services) to conduct a thorough evaluation of your environment and recommend the best approach to migrating to your public cloud provider.

#### Migration Process

Migrating content is a relatively standard process. There are two primary routes. [The most straightforward approach](https://help.tableau.com/current/server/en-gb/migrate_on-prem_to_cloud.htm) involves backing up your existing Tableau Server environment, installing Tableau Server in the new location, and then restoring the backup file.

However, as part of the migration process, you may consider [identifying content that is no longer being actively used](https://help.tableau.com/current/server/en-gb/adminview-stale-content.htm) on your existing server. You may then manually migrate only desired content to your new environment. This is most commonly used for smaller deployments which have fewer assets or if there are significant administrative changes being made in tandem (like changing the identity store). If you have acquired [Tableau Advanced Management](https://help.tableau.com/current/server/en-gb/itm_intro.htm), the [Content Migration Tool](https://help.tableau.com/current/server/en-gb/cmt-intro.htm) can significantly speed up your ability to migrate selected assets to the new environment.

Enterprises migrating their analytics applications and data infrastructure to AWS require expertise, resources and alignment of business and IT strategy. Many organisations can accelerate their migration and time to value through working with a consulting partner validated by both Tableau and AWS. To learn more about this specialised offering, see [Modern cloud analytics](https://www.tableau.com/en-gb/solutions/Modern-Cloud-Analytics).

#### Architecture

While you’ll no longer be responsible for installing and maintaining physical or virtual machines in your own network to run Tableau Server, you’ll still need to specify and configure [adequate virtual machine (VM) resources](https://help.tableau.com/current/blueprint/en-gb/bp_hardware_platform.htm#hardware-requirements) with your specific cloud provider. As you did when you initially installed Tableau Server in your own environment, you’ll want to consider [initial sizing](https://help.tableau.com/current/blueprint/en-gb/bp_hardware_platform.htm#initial-sizing) for your public cloud environment.

As public cloud environments are entirely virtualised, one of their primary benefits is flexibility to add additional capacity as you find the need. For example, you may easily duplicate your initial configuration to facilitate creation of separate [production and test environments](https://help.tableau.com/current/blueprint/en-gb/bp_hardware_platform.htm#server-environments). In addition, public cloud environments provide the perfect flexibility for [scaling Tableau Server](https://help.tableau.com/current/blueprint/en-gb/bp_hardware_platform.htm#scalability) up (expanding processor, memory or disk capacity for a single VM) or out (adding additional VM nodes). With no more concerns about hardware or infrastructure requirements in your own network, you may easily modify existing VMs or “spin up” new ones, facilitating your desired [high availability](https://help.tableau.com/current/blueprint/en-gb/bp_hardware_platform.htm#high-availability) and [disaster recovery](https://help.tableau.com/current/blueprint/en-gb/bp_hardware_platform.htm#disaster-recovery) scenarios.

#### Networking

Considering that your Tableau Server will no longer be behind your corporate firewall, connection consideration for both data source access and user access will be critical. As you plan, you will need to balance both security and accessibility. Cloud providers have a robust set of services to enable secure and flexible communication, as evidenced by this [Amazon Web Services example](https://help.tableau.com/current/guides/enterprise-deployment/en-gb/edg_part3.htm#AWSexampe).

While specific services are different for each cloud provider, your networking considerations do not change. There are three primary routes of communication you will need to enable as you establish your networking rules.

1. Tableau Server will need to be able to connect to data sources.
2. Creators will need to be able to access both Tableau Server and necessary data sources (whether the data sources are on-premises or cloud-hosted).
3. Your data community will need access to Tableau Server.

The path you take to achieve this will vary, depending on your choice of cloud provider and your organisation’s network infrastructure. Regardless, you’ll need to accommodate each of these requirements to successfully migrate Tableau Server to the public cloud.

#### Data Connectivity

While overall networking considerations discussed previously are important, perhaps the most critical consideration you’ll need to make early in your migration planning is data connectivity. Depending on where critical data sources are located, connecting your public cloud-based Tableau Server to them may be straightforward or may involve more complex requirements.

If your data sources are also being moved to the same public cloud provider, modifying Tableau Server data connection names or IP addresses may be all that is required. However, your data sources may still be located within your existing network, behind your corporate firewall. In this case, you’ll need to leverage vendor-specific services to create secure pathways to your data, have your networking team make firewall modifications to allow Tableau Server access or migrate the data itself to a cloud-based data provider (such as Databricks or Snowflake).

#### Tableau Licensing

Whether you choose to deploy Tableau Server on-premises or in the cloud, there are no licensing implications. You may even use the same licence keys when you migrate to the new environment.

## More resources

For more helpful information on migrating Tableau deployments to Tableau Cloud, check out these resources:

- [Webinar: A Blueprint Approach to Implementing Tableau Cloud with Crowdstrike](https://www.tableau.com/en-gb/learn/webinars/blueprint-approach-implementing-tableau-cloud-crowdstrike)
- [Tableau Cloud migration homepage](https://www.tableau.com/en-gb/solutions/tableau-migration)
- Detailed technical considerations for migrating from Tableau Server to Tableau Cloud [Server on Windows](https://help.tableau.com/current/server/en-gb/migrate_server_to_cloud_overview.htm) | [Server on Linux](https://help.tableau.com/v0.0/server-linux/en-gb/migrate_server_to_cloud_overview.htm)
- [Tableau Cloud Migration Readiness Assessment](https://exchange.tableau.com/products/921): This is an accelerator (a premade Tableau workbook) available for free through the Tableau Exchange. The Tableau Cloud Migration Readiness Assessment quickly examines the way you’re using Tableau Server (23.1+) to understand if there are any use cases which may need to be adapted before migrating to Tableau Cloud. In just a few minutes, the assessment provides a data-driven approach to understand your technical readiness for a Tableau Cloud migration.