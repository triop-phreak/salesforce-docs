---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a9b499fc681d7d20fda1afdf714777460ca70841cfda34a0fdf6f0476ebbe24
title: Intelligent Document Automation for Consent and Disclosures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_consent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_consent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2daded8c9f1f770e863d59aee5389dc820df6724a40e8b64ccbfba7fd8a5ba0
description: Manage consent and disclosure documents, generate authorization request forms, and track user responses by using Intelligent Document Automation features.
products:
  - Financial Services
release: "264"
---
# Intelligent Document Automation for Consent and Disclosures

Manage consent and disclosure documents, generate authorization request forms, and track user responses by using Intelligent Document Automation features.

Consent and disclosure authorizations are important steps in many business processes. Examples of consent documents include annual privacy policies, or disclosure statements about the sharing of financial data.

Consent is the explicit permission granted by a customer to a financial services company in order to perform a specific action on their behalf. A disclosure is any information a financial services company is required by regulations to give to a customer which describes key product functionality, terms, or conditions.

The Intelligent Document Automation data model includes objects that support consent and disclosure management.

Intelligent Document Automation Objects  
| Object Name | Description |
| --- | --- |
| Authorization Form | Represents a form used to present the appropriate information to a person in order to ask for their consent. |
| Authorization Form Consent | Identifies whether a person consents to an information authorization request form, and captures information about when and how consent was given. |
| Authorization Form Data Use | Defines the forms that can be used to fulfill a data use purpose. |
| Authorization Form Text | Represents the text, or a link to the text, of an authorization form for a specific language and time period. |
| Authorizable Form Request Record | Links a record, such as an account or financial account, to an instance of an authorization form presented to a person for their consent. |
| Data Use Legal Basis | Identifies a regulation or policy that governs consent and disclosure requirements. |
| Data Use Purpose | Defines a reason for collecting consent and disclosure information. |
| Digital Signature | Represents an instance of a person’s signature that’s captured electronically and used to indicate their consent. |
| Info Authorization Request | Represents a request made to a person to consent to one or more authorization forms. |
| Info Authorization Request Form | Represents an instance of an authorization form, including the appropriate text, to be presented to a person for their acknowledgment or consent. |
| Multiparty Information Authorization Request | Tracks a request for multiple parties of authorization on a Data Use Purpose. For example, consent requests to share the required documents to open a joint financial account or share mortgage disclosures to loan applicants (borrower + co-borrower). |

- **[Configure Intelligent Document Automation for Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_consent_settings.htm&release=264.0.0&type=5)**  
    Configure the Intelligent Document Automation Settings for Authorization and Consent.
- **[Add Data Use Purposes for Consent and Disclosures](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_consent_data_use.htm&release=264.0.0&type=5)**  
    Define the business and legal reasons why authorizations and consent are required.
- **[Manage Authorization Form Text Versions](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_consent_versions.htm&release=264.0.0&type=5)**  
    Manage different versions of consent and disclosure authorization form text based on locale and time period.
- **[Generate Consent Authorization Requests](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_consent_generate_requests.htm&release=264.0.0&type=5)**  
    Manage consent and disclosure authorizations from customers alongside the accounts, financial accounts, and other records they pertain to. Generate multiple authorization form requests for a data use purpose.
- **[Gather Consent and Disclosure Authorizations from Customers](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_consent_gather_responses.htm&release=264.0.0&type=5)**  
    Make sure that your customers agree to information disclosure policies before capturing or sharing sensitive data. Monitor consent and disclosure authorization requests provided to users, and track their responses. The process also supports consent on behalf of another person or group.

#### See Also

- [Data Model Overview](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_diagram.htm&type=5&language=en_US)