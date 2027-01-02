---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d18e29dd0284e6f4fcfd8c14241824277bb57fda90047ef28c033c8a26ba4ef
title: Security Policy Requirements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-code-security-policy-requirements.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-security-policy-requirements.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b7abdccf47a96865cf505ee8ea6519cd17c0d7be820c95160e1bb7ea3d2fd15
products:
  - AppExchange
---

# Security Policy Requirements

Requirements: Before you list your solution on AgentExchange, you must have a security program that demonstrates your company’s commitment to security. Also, to help customers evaluate the quality of your solution, you must share your program info with them.

Recommendations: We recommend including these elements in your program.

## Designate a Security Expert

Protecting your solution from security threats is easier when you integrate security considerations into all stages of development. One of the best ways to ensure that your solution follows security guidelines is to designate a security expert on your development team. Have your entire development team collaborate with the security expert through all stages of development: design, implementation, and testing. Postponing security considerations until the final stages of development increases the likelihood that your team unknowingly propagates security violations as they code. Regular collaboration prevents needless accumulation of security violations and helps avoid delays in preparing a successful AgentExchange security review submission.

## Implement a Security Policy

Build a corporate security policy that details how your company protects customer assets, such as user data. Inform the customer of the activities that they can do to help secure the solution from end to end.

## List Services and Artifacts

List the services and artifacts included in your solution such as web and mobile solutions, web services, APIs, and SDKs.

## Inventory Third-Party Libraries

Keep an inventory of the third-party libraries and the versions that are required for your solution to operate correctly.

## Create Architecture Diagrams

Provide architecture diagrams that display data touch points, information flows, authentication, authorizations, and other security controls.

## List Certifications

Share all applicable certification reports such as:

- HIPAA: Health Insurance Portability and Accountability Act
- PCI DSS: Payment Card Industry Data Security Standards
- SOC 2: System and Organization Controls 2 criteria for managing customer data
- ISO27001: Information security management

## Get a Third-Party Audit

Have an independent third party conduct a security audit. Share the summary with your customers.

## Document Security-Assurance Activities

Document company-level security-assurance activities including:

- Software development lifecycle (SDLC) methodology
- Vulnerability management
- Remediation service-level agreements (SLAs)
- Supplier and dependency security program
- Security-awareness training
- Security breach response procedures

## List Sensitive Data

List all sensitive data that your solution processes or stores such as payment instrument data, personal data, and health data.

## Disclose Data Storage Locations and Providers

If your solution stores or processes regulated data, such as personally identifiable data and health data, disclose a list of data storage locations. Identify countries and providers such as Amazon Web Services (AWS), Azure, and Google Cloud Platform (GCP).

## Identify Third-Party Data Sharing

Provide a list of third-party suppliers that you share customer data with.

## Provide Security Contact Information for Salesforce

All ISV partners must designate security leadership contacts in the [Partner Console](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-launch-partner-console.html) and update these contacts whenever necessary to maintain accuracy and completeness. When you log in to the console, you’re prompted to provide contact information for your security leadership team, including names, email addresses, and phone numbers.

Every six months, the console prompts you to review and confirm that these contacts are still accurate. We recommend using a distribution list or shared inbox to ensure continuity if team members change.

To make sure you get our emails, avoid generic email usernames for your distribution lists. For example, security@example.com might get flagged as spam. A username like security+example@example.com is more likely to be delivered. For details, see [Role-Based Email Addresses](https://help.salesforce.com/s/articleView?id=mktg.pardot_admin_role_based_email_address.htm&type=5).

Salesforce uses this information only for security incident response and related communications. This information isn’t posted publicly and is separate from the public contact info in the Share Contact Info section.

To make updates to your security contacts at any time, go to Company Info in the Partner Console.

## Complete Security Review for Private Listings

Customers can install an app or agent from a private listing only after it passes [Salesforce security review](https://developer.salesforce.com/docs/platform/isvforce/guide/security-review-manage.html).  

When Salesforce approves your listing, the install buttons on your listing turn on automatically. Before approval, customers who select an install button see a message that installation is unavailable until the security review is complete. This restriction applies only to installations from the AgentExchange listing page. Your marketing team can still preview your listing.

## Share Contact Info

Publish contact information so that it’s easy for customers to get support and report security incidents.
