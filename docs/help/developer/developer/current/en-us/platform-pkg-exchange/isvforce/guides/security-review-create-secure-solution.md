---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92a1b6051b200c8d5eeae876c1399a367b021121f7a027d6913cc6aec3eed905
title: Security Requirements for ISV Partners and AgentExchange Solutions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/security-review-create-secure-solution.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/security-review-create-secure-solution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c538c213e457f14f30a316760994bc2c53278d803fc1f68b79e484727b64b52
products:
  - AppExchange
---

# Security Requirements for ISV Partners and AgentExchange Solutions

[Effective Date: August 9, 2023] As a Salesforce Partner, you’re responsible for implementing and maintaining a comprehensive security program and maintaining the security of all applications that you list on AgentExchange or distribute under the ISV Partner Program.

**note:** These Security Requirements for ISV Partners and AgentExchange Solutions (“Requirements”) are current as of the listed effective date and remain in effect until or unless they’re superseded at this same or redirected URL by a version with a later effective date. SFDC updates or modifies these Requirements from time to time in its sole discretion, with or without notice. These Requirements are subject to and made part of the ISV Partner Program Policies and Salesforce Partner Program Agreement (“SPPA”) at [https://www.salesforce.com/company/legal/agreements/](https://www.salesforce.com/company/legal/agreements/). Capitalized terms not defined in these Requirements have the meaning given to them in the SPPA.

**note:** Salesforce uses AI to help with the AgentExchange security review. AI doesn't replace human reviewers. People make the final decision on each review.

The AI runs through the Einstein Trust Layer, and your package code stays on infrastructure that Salesforce manages. The Trust Layer includes features such as data masking, dynamic grounding, zero data retention, toxicity detection, prompt injection defense, and audit logging.

**important:** Partner Applications, which includes managed packages, Salesforce Platform API solutions, Marketing Cloud Engagement API solutions, and other solutions referred to herein, are Non-SFDC Applications as defined in Salesforce’s Main Services Agreement (available at [https://www.salesforce.com/company/legal/agreements](https://www.salesforce.com/company/legal/agreements) or successor URL). Notwithstanding any security review of a Partner Application, Salesforce makes no guarantees regarding the quality or security of any Partner Application and Customers are responsible for evaluating the quality, security, and functionality of Partner Applications.

As a condition of your participation in the ISV Partner Program, you must adhere to the security requirements outlined in this document. These requirements include general requirements applicable to all ISV Partners and Partner Applications, and additional requirements that are specific to Partner Applications that use or connect with specific technology or are intended for use in specific industries. In these requirements, Partner Applications are also referred to as “solutions.” When you create or edit an AgentExchange listing, you’re required to confirm that you complied with these requirements.

The security requirements in this document aren’t exhaustive. We encourage Partners to follow all applicable industry security standards.

## General AgentExchange Requirements

-   All Partners must comply with the requirements described in [Security Policy Requirements](https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-security-policy-requirements.md).
-   All Partner Applications must comply with the requirements described in [Prevent Secure Coding Violations](https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-prevent-violations.md).
-   All Partner Applications must pass a Salesforce Security Review and Assessment where required under the ISV Partner Program Policies.

## B2C Commerce Solution Security Requirements

If your Partner Application is a B2C Commerce Cartridge or Headless Integration, you must also follow the requirements described in [Secure Your B2C Commerce Solution](https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-b2c-commerce.md). These B2C Commerce specific requirements are in addition to the General AgentExchange Requirements.

## Tableau Accelerator Security Requirements

If your Partner Application is a Tableau Accelerator, you must also follow the requirements described in [Secure Your Tableau Accelerator](https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-tableau.md). These Tableau specific requirements are in addition to the General AgentExchange Requirements.

## Agentforce Security Requirements

If your Partner Application is an Agentforce solution, you must also follow the requirements described in [Secure Your Agentforce Solution](https://developer.salesforce.com/docs/platform/isvforce/guide/secure-agentforce.md). These Agentforce specific requirements are in addition to the General AgentExchange Requirements.

## Connected App and External Client App Security Requirements

If your Partner Application includes a Connected App and/or an External Client App (ECA), you must also follow the requirements described in [Secure Your Connected Apps and External Client Apps](https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-ac-eca.md). These Connect App and ECA specific requirements are in addition to the General AgentExchange Requirements.

## Security Requirements Topics

- [Security Policy Requirements](https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-security-policy-requirements.md)
- [Prevent Secure Coding Violations](https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-prevent-violations.md)
- [Secure Your B2C Commerce Solution](https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-b2c-commerce.md)
- [Secure Your Tableau Accelerator](https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-tableau.md)
- [Secure Your Agentforce Solution](https://developer.salesforce.com/docs/platform/isvforce/guide/secure-agentforce.md)
- [Secure Your Connected Apps and External Client Apps](https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-ac-eca.md)
- [Secure Your Flow Connectors](https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-secure-your-flow-connectors.md)
- [Secure Your UI Bundles](https://developer.salesforce.com/docs/platform/isvforce/guide/security-review-secure-ui-bundles.md)
