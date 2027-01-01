---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e8f765bda934204ee7bc906e964e50f1e0c35c33baad119dbe79977d84ff88f
title: Account Manager Knowledge Articles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_account_manager_knowledge_articles.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_knowledge_articles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afda066212cbb1d501b8057187afc9df1968973214d158086fbefe6bea398343
description: Review knowledge articles about upcoming security changes to Account Manager for B2C Commerce, and find other articles about administration, users, and security.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Account Manager Knowledge Articles

Review knowledge articles about upcoming security changes to Account Manager for B2C Commerce, and find other articles about administration, users, and security.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

## Upcoming Account Manager Changes

Review upcoming security changes to Account Manager for B2C Commerce, when they take effect, and whom the changes affect.

   
| Effective | Change | Who's Affected | Article |
| --- | --- | --- | --- |
| January 2027 | Account Manager removes service roles from access tokens. No action is required. | API client owners, Account Manager admins | [Excluding Account Manager Service Roles from Access Tokens on B2C Commerce](https://help.salesforce.com/s/articleView?id=005391283&type=1&language=en_US) |
| February 2027 | The `/dw/oauth2` endpoint is deprecated. Use `/dwsso/oauth2` instead. | Developers | [Deprecation Notice for /tokeninfo and /dw/oauth2 endpoints in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=000927357&type=1&language=en_US) |
| March 1, 2027 | Salesforce begins deprecating the Salesforce Authenticator (SFA) mobile app. Account Manager blocks enrollment for new users and reenrollment for current users. | Account Manager admins | [B2C Commerce Customer Guide for Salesforce Authenticator (SFA) Deprecation](https://help.salesforce.com/s/articleView?id=005468365&type=1&language=en_US) |
| March 10, 2027 | Account Manager enforces phishing-resistant MFA (PRMFA) for admins. | Account Manager admins | [Mandatory Phishing-Resistant MFA (PRMFA) for Account Manager Admin Roles in B2C Commerce](https://help.salesforce.com/s/articleView?id=005460901&type=1&language=en_US) |
| March 10, 2027 | Account Manager introduces IP allowlisting for orgs without MFA. | Account Manager admins, developers | [Mandatory IP Allowlisting Enforcement for Account Manager Organizations Without MFA in B2C Commerce](https://help.salesforce.com/s/articleView?id=005460903&type=1&language=en_US) |
| March 10, 2027 | An infrastructure upgrade introduces breaking changes to error codes, refresh token expiration, and address claims. | Developers | [Account Manager Infrastructure Upgrade: Guide to Upcoming Breaking Changes on B2C Commerce](https://help.salesforce.com/s/articleView?id=005393367&type=1&language=en_US) |
| March 10, 2027 | The new API client secret UI and endpoints are available for zero-downtime client secret rotation. | Developers | [Migration Guide for Zero-Downtime API Client Secret Rotation in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=005461458&type=1&language=en_US) |
| April 7, 2027 | Account Manager retires the Resource Owner Password Credentials (ROPC) grant. | Account Manager admins, developers | [Refresh Token Rotation Enforced and Password Grants Disabled in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=005461459&type=1&language=en_US) |
| April 7, 2027 | Account Manager blocks password and implicit grants. Legacy client secret endpoints return errors. | Account Manager admins, developers | [Migration Guide for Zero-Downtime API Client Secret Rotation in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=005461458&type=1&language=en_US) |
| To be announced | Migrate existing shared API clients to a single-organization assignment. | API client owners, Account Manager admins | [Security Updates for Account Manager API Clients Assigned to Multiple Organizations for B2C Commerce](https://help.salesforce.com/s/articleView?id=005316038&type=1&language=en_US) |

## Other Account Manager Knowledge Articles

These articles answer common questions, describe workarounds, and explain tasks that require help from Salesforce Customer Support.

  
| Subject | Article | Description |
| --- | --- | --- |
| Administration | [Account Manager for B2C Commerce FAQs for an Account Administrator](https://help.salesforce.com/s/articleView?id=000391153&type=1&language=en_US) | Review answers to common questions from Account Manager administrators. |
| Multi-factor authentication | [B2C Commerce Multi-Factor Authentication FAQ](https://help.salesforce.com/s/articleView?id=000392688&type=1&language=en_US) | Review answers to common questions about multi-factor authentication (MFA) for Account Manager users. |
| Multi-factor authentication | [Exclude Call Center Users From MFA Auto-Enablement for B2C Commerce](https://help.salesforce.com/s/articleView?id=000390067&type=1&language=en_US) | Open a support case to exclude call center users from automatic MFA enablement. |
| Security | [Security Best Practices & Enhancements when using Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=004754252&type=1&language=en_US) | Review recommendations for securing Account Manager, such as removing inactive users and unused API clients. |
| Single sign-on | [How To Set Up Separate Account Manager orgs For B2C Commerce Users On SSO](https://help.salesforce.com/s/articleView?id=000394931&type=1&language=en_US) | Open a support case to set up a separate Account Manager organization for users who sign in with single sign-on (SSO). |
| Users | [Automatic Removal of Deleted B2C Commerce Users in Account Manager](https://help.salesforce.com/s/articleView?id=000394858&type=1&language=en_US) | Monitor user deletion and permanent removal, and export audit logs. |
| Users | [Bulk Importing Users in Account Manager for B2C Commerce](https://help.salesforce.com/s/articleView?id=000391258&type=1&language=en_US) | Import many users at once with the sfcc-ci command-line tool. |

#### See Also

- [Search Knowledge Articles for Account Manager for B2C Commerce](https://help.salesforce.com/s/search-result?language=en_US#q=Account%20Manager%20B2C%20Commerce&t=allResultsTab&sort=relevancy&f:@objecttype=[KBKnowledgeArticle]&f:@sflanguage=[en_US])