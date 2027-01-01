---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e220cdf40e23a2037eff394e64047a3bd0b902e63739e11a69c26af16b591b9
title: Considerations for the Vaccine Eligibility Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/vaccine_packages_considerations_ve_pkg.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.vaccine_packages_considerations_ve_pkg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: edd7300395e52c7145665e655641da93d6f6d25937f7f55fe53df4b866ac05f0
description: Before you start, review the considerations and prerequisites for the Vaccine Eligibility Package.
products:
  - Salesforce Platform
release: "264"
---
# Considerations for the Vaccine Eligibility Package

Before you start, review the considerations and prerequisites for the Vaccine Eligibility Package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-vaccine_cloud-264-0-0-production-enus/efba81cf-4df2-478b-9074-4524c9b354ed/images/icon_important.png)

Important To address any compliance considerations, consult with your legal counsel. These packages are considered Non-SFDC Applications under your organization’s Main Services Agreement, and that Main Services Agreement doesn’t apply to your use of these packages.

## Considerations for Safety Cloud Packages in General

These considerations apply to Safety Cloud Packages in general.

- Safety Cloud packages intend to provide tools that help accelerate your deployment of vaccine registration, vaccine post processing, and COVID-19 health verification solutions. Make configuration decisions based on your particular use case.
- To protect the security of recipients’ information, we recommend using [Multi-Factor Authentication](https://help.salesforce.com/articleView?id=security_overview_2fa.htm&language=en_US) and enabling [Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_overview.htm&type=5&language=en_US).
- Make sure that you follow secure coding guidelines. For more information, see the [Salesforce Security Guide](https://help.salesforce.com/s/articleView?id=xcloud.security_secure_your_org.htm&type=5&language=en_US).
- To manage public access to your vaccine form, follow Experience Cloud security practices. See [Secure Your Experience Cloud Sites](https://help.salesforce.com/articleView?id=networks_secure_community.htm&language=en_US) and [Guest User Record Access Developer Best Practices](https://www.learnexperiencecloud.com/s/article/Guest-User-Record-Access-Development-Best-Practices).
- Be mindful of the values that you store about your recipients. We recommend that you avoid collecting information that you don’t need and any sensitive information that can be used for discrimination or other unlawful purposes. For more information, see our [Acceptable Use and External-Facing Services Policy](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/Agreements/policies/ExternalFacing_Services_Policy.pdf).
- Adhere to the accepted data-retention policies and related privacy laws for your organization, wherever they apply.
- To help ensure equity in vaccine distribution and administration, review the [Principles for the Ethical Use of COVID-19 Vaccine Technology Solutions](https://www.salesforce.com/news/stories/principles-for-the-ethical-use-of-covid-19-vaccine-technology-solutions) and follow our tips for [Integrating Ethics into Vaccine Management](https://www.salesforce.com/blog/ethical-vaccine-management-technology/).

## Considerations for the Vaccine Eligibility Package

These considerations apply to Vaccine Eligibility Package specifically.

## Prerequisites for Vaccine Cloud Eligibility Packages

- If you plan to use Marketing Cloud Engagement to send updates to recipients, set it up first. For details, see [Marketing Cloud Engagement Setup](https://help.salesforce.com/articleView?id=mc_overview_administration.htm&language=en_US).
- Make sure that you have the correct licenses. For the eligibility packages, you need Health Cloud and Health Cloud Platform permission set licenses enabled in your org.
- In Setup, turn on Data Protection and Privacy, and select **Make data protection details available in records**.
- To improve security and performance with the Vaccine Eligibility packages, deactivate the Standard Lead Duplicate Rule in **Setup** | **Data Management** | **Duplicate Management** | **Duplicate Rules**. If you don’t, legitimate recipients sometimes are unable to sign up for or receive updates.

## What the Eligibility Package Changes in Your Org

- When you download the Vaccine Eligibility packages, several things happen:
    - We turn on the Site.com page cache permission.
    - Two consent records, `DataUseLegalBasis` and `DataUsePurpose`, are created for your org with the name **Vaccine Eligibility Updates**.
    - We add a Visualforce page for each part of the sign-up flow: **Vaccination Sign-Up Form**, **Vaccination Sign-Up Success Page**, **Vaccination Sign-Up Start Page**, and **Vaccination Sign-Up Error Page**.
- When a recipient signs up using the form, we create a lead record with their information. When you follow the setup steps in this guide, related individual and consent records are created for each lead with a scheduled Apex job.
- The Vaccine Eligibility Form package has a strategy to help prevent losing sign-ups during the flow:
    - You can capture and report skipped leads. When handling Registration events, EventLeadRegistrationTrigger receives events in a batch and processes each event to create a lead record. If we can’t create a lead due to an invalid or incomplete set of properties, we skip it and process the next one in the batch.
    - If an exception occurs during the operation, we maintain the event processing order. After EventLeadRegistrationTrigger processes a batch, the list of leads is queued into the AsyncLeadInsert for lead insertion into the database. When there’s an error, the batch of events is resent and processed again after a delay, during which no other event is delivered.
    - We create a list of leads that failed to insert into the database, which you can capture and report. The AsyncLeadInsert Apex job adds leads to one of two lists: insertedLeads or failedLeads.
    - You can capture and report when an exception occurs during the AsyncLeadInsert Apex job.
    - If there’s an unexpected failure during the AsyncLeadInsert Apex job, we retry the same operation up to five times.

## Eligibility Product Limits

Salesforce sets an hourly peak limit of 1,200,000 for Asynchronous Registration submissions. If you anticipate exceeding this limit, contact Salesforce. To contact Salesforce, log a case, and provide this information.

- The production or sandbox Organization ID. To find your org’s ID, from Setup, in the Quick Find box, enter Company Information, and then select **Company Information**.
- Your requested limit.
- A business reason for the limit increase.

## Language Support for Eligibility Packages

- Supported languages for the Vaccine Eligibility packages are English, Spanish (Mexico), French (Canada), and Japanese.
- To provide the Vaccine Cloud solutions in another language, use [Translation Workbench](https://help.salesforce.com/articleView?id=workbench.htm&language=en_US). We don’t support right-to-left languages.