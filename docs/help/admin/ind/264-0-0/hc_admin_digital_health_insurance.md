---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d89eaee86e91116eee3298f282d75e035400b34e1a683671ca31e72a1a02a7f
title: Digital Health Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_digital_health_insurance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_health_insurance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 788376cd8b0af0a4d25585140e8d6cf8dff533345a60e3e7fbbbcdaa25171356
description: Digital Health Insurance in Health Cloud provides a guided, multi-step quoting experience that enables brokers to discover, compare, and generate insurance quotes within a single workflow. Built for small group insurance scenarios, this feature brings together plan discovery, census data processing, plan comparison, and AI-assisted recommendations to simplify how quotes are created.
products:
  - Health
release: "264"
---
# Digital Health Insurance

Digital Health Insurance in Health Cloud provides a guided, multi-step quoting experience that enables brokers to discover, compare, and generate insurance quotes within a single workflow. Built for small group insurance scenarios, this feature brings together plan discovery, census data processing, plan comparison, and AI-assisted recommendations to simplify how quotes are created.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions with Health Cloud, Digital Insurance, and Agentforce for
              Health Cloud add-on licenses
            </p>
          </td>

        </tr>
      </tbody>
    </table>

Today, brokers and payer teams rely on a mix of carrier portals, spreadsheets, and manual processes to gather census data, evaluate plans, and generate quotes. This fragmented landscape leads to repeated data entry, inconsistent outputs, and delays in responding to customers. Digital Health Insurance addresses these challenges by centralizing the quoting experience in Health Cloud—reducing manual effort, improving accuracy, and enabling faster quote turnaround.

With built-in intelligence and structured workflows, organizations can streamline operations while delivering a more consistent and efficient experience for brokers and employers.

Key Persona: Users across payer and broker organizations interact with Digital Health Insurance based on their roles.

- Payer Account Executives (AEs) manage broker relationships and support complex quoting scenarios. They use the platform to track opportunities, guide brokers, and focus on high-value accounts.
- Small Group Brokers are the primary users of the quoting experience. They upload census data, filter and compare plans based on client needs, and generate quotes—leveraging AI recommendations to identify the best-fit options quickly.
- Employer Representatives (HR/Benefits Managers) provide employee census data, review plan options, and finalize selections for their workforce, relying on brokers for guidance and faster turnaround.

With Digital Health Insurance, your organization can:

- Guide brokers through a structured, end-to-end quoting flow
- Simplify plan discovery using filters like coverage, medications, and contribution preferences
- Process census data efficiently to support accurate plan rating
- Compare plans with enriched data and AI-driven recommendations
- Generate quotes faster while reducing manual effort and errors

- **[Get Your Org Ready to Use Digital Health insurance](https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_get_org_ready.htm&release=264.0.0&type=5)**  
    Before you get started with Digital Health Insurance, set up Digital Insurance, configure Group Benefits in Digital Insurance, and enable Digital Experiences.
- **[Create a Custom Permission Set for Internal and Partner User](https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_health_insurance_assign_permission_sets.htm&release=264.0.0&type=5)**  
    Create one permission set for the internal user and one for the partner user. Each permission set uses a different license and the same system permissions.
- **[Set Up Digital Health Insurance](https://help.salesforce.com/s/articleView?id=ind.hc_admin_setup_digital_health_insurance.htm&release=264.0.0&type=5)**  
    Turn on the experiences, pricing, quote, context, discovery, and revenue settings that brokers use to compare plans and generate a quote.
- **[Create Partner User Profiles](https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_health_insurance_create_a_partner_profile.htm&release=264.0.0&type=5)**  
    Create the DHI Partner User and Medicare Sales Partner User profiles, and grant the system permissions that those partner users need.
- **[Set Object Permissions for the DHI Partner User](https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_set_object_permissions_partner_user.htm&release=264.0.0&type=5)**  
    Give the DHI Partner User profile access to the quote, census, class, and catalog objects used to compare plans and generate a quote.
- **[Set Object Permissions for the Medicare Sales Profile](https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_set_object_permissions_medicare_sales.htm&release=264.0.0&type=5)**  
    Give the Medicare Sales Partner User profile and the internal user profile access to the objects used to enroll a beneficiary.
- **[Enable a Broker Account and Create a Partner User](https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_health_insurance_enable_partner_user.htm&release=264.0.0&type=5)**  
    To allow a broker to sign in through the partner site, first enable the broker account as a partner account and then create a partner user from the associated contact.
- **[Assign Permission Sets to Partner Users](https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_health_insurance_assign_permission_sets_users.htm&release=264.0.0&type=5)**  
    Assign the appropriate permission sets to Digital Health insurance and Medicare Sales reps so that they can access the features required for their respective sales processes.
- **[Configure the Field-Level Security Permissions for DHI Users](https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_config_object_fls_for_dhi_user.htm&release=264.0.0&type=5)**  
    Grant Visible access on the quote, census, and product fields that the DHI Partner User profile uses to create a quote and view pricing.
- **[Define Sharing Settings for DHI Users](https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_config_sharing_settings.htm&release=264.0.0&type=5)**  
    Set the organization-wide default external access that partner users need for quotes, census records, accounts, opportunities, and catalog data.
- **[Create an Experience Cloud site](https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_health_insurance_create_experience_cloud_site.htm&release=264.0.0&type=5)**  
    To give brokers a dedicated external site where they can log in and work with quotes, create an Experience Cloud site by using the partner template.
- **[Add Create Group Insurance Quote Flow to Quote Record Page](https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_health_insurance_add_button_to_quote_page.htm&release=264.0.0&type=5)**  
    To allow users to launch the quote flow directly from a quote record, add the Create Group Insurance Quote action button to the quote page layout.
- **[Set Up Medicare Sales Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_set_up_medicare_sales_flow.htm&release=264.0.0&type=5)**  
    Guide sales representatives through an end-to-end experience for enrolling beneficiaries in Medicare health plans. Starting from a Salesforce person account, representatives can complete each stage of the Medicare sales journey in one flow without switching between multiple carrier systems.
- **[Use Digital Health Insurance](https://help.salesforce.com/s/articleView?id=ind.hc_user_digital_health_insurance.htm&release=264.0.0&type=5)**  
    Quickly find and compare the right insurance plans, receive AI-driven recommendations, and generate accurate quotes in one seamless flow. Save time, reduce manual effort, and deliver better, faster proposals to clients.