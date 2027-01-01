---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c313f319b32de45eb4d76f150b7e6b90b7c31d0139c9b49a1247484b7433b04
title: How Is the Health Check Score Calculated?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_health_check_score.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_health_check_score.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3aee071119ca9138e0a2c588f571d5f3a5e4ab74b5b079f6e7f583835cbdca2c
description: The Health Check score is calculated by a proprietary formula that measures how well your security settings meet the Salesforce Baseline Standard or your selected custom baseline. Settings that meet or exceed compliance raise your score, and settings at risk lower your score.
products:
  - Security
release: "264"
---
# How Is the Health Check Score Calculated?

The Health Check score is calculated by a proprietary formula that measures how well your security settings meet the Salesforce Baseline Standard or your selected custom baseline. Settings that meet or exceed compliance raise your score, and settings at risk lower your score.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Risk Categories, Scores, and Grades

There are four risk categories: High-Risk, Medium-Risk, Low-Risk, and Informational. The risk categories affect your Health Check score, with High-Risk settings counting the most, Low-Risk settings counting the least, and Medium-Risk settings in the middle. Settings in the Informational category don’t factor in to your Health Check score.

If all settings meet or exceed the standard, your total score is 100%. As you update your settings, the green bar moves to the right.

![Health Check page with 79% score and Fix Risks button shown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/health_check/health_check_score.png)

Your org's grade is based on its score.

- 90% and above = Excellent
- 80%–89% = Very Good
- 70%–79% = Good
- 55%–69% = Poor
- 54% and below = Very Poor

## Health Check Score Considerations

- New Salesforce orgs have an initial score less than 100%. Use Health Check to quickly improve your score by eliminating high risks in your Password Policies and other setting groups.
- Your score can change if Salesforce adds or removes options that are used in the score calculation.
- You can see your score on the Health Check page, but not through the API.

## Recommended Actions Based on Your Health Check Score

 
| If your total score is... | We recommend that you... |
| --- | --- |
| 0%–33% | Remediate high risks immediately. |
| 34%–66% | Remediate high risks in the short term and medium risks in the long term. |
| 67%–100% | Review Health Check periodically to remediate risks. |

## Health Check Score Security Settings Reference

These tables list the Salesforce baseline standard settings, risk levels, and values from the default Salesforce Baseline Standard. If you’re using a custom baseline, your information differs. Settings are listed in alphabetical order for easy reference. They may appear in a different order on the Health Check Setup page.

## High-Risk Security Settings

   
| Setting | Compliant Value | Warning Value | Critical Value |
| --- | --- | --- | --- |
| Allow access to External Client App consumer secrets via Metadata API | Enabled | N/A | Not enabled |
|   | Enabled | N/A | Not enabled |
| Enable clickjack protection for customer VisualForce pages with headers disabled | Enabled | N/A | Not enabled |
| Enable clickjack protection for customer VisualForce pages with standard headers | Enable clickjack protection for customer VisualForce pages with standard headers | Enable clickjack protection for customer VisualForce pages with standard headers | Enable clickjack protection for customer VisualForce pages with standard headers |
| Enable clickjack protection for non-Setup for Salesforce pages | Enabled | N/A | Not enabled |
| Enable clickjack protection for Setup pages | Enabled | N/A | Not enabled |
| Enable CSRF protection on GET requests on non-setup pages | Enabled | N/A | Not enabled |
| Enable CSRF protection on POST requests on non-setup pages | Enabled | N/A | Not enabled |
| Enable the SMS method of device activation | Enabled | N/A | Not enabled |
| Expired certificates | No certificates have expired | One or more certificates have expired | N/A |
| Lock sessions to the domain in which they were first used | Enabled | N/A | Not enabled |
| Maximum invalid login attempts | 3 | 5, 10 | No Limit |
| MFA Enabled | Enabled | N/A | Not enabled |
| Number of Objects with Default External Access Set to Public | No objects with default external access set to public exist | At least one object with default external access set to public exists | N/A |
| Number of security risk file types with hybrid behavior | No security risk file types have hybrid behavior enabled | One or more security risk file types has hybrid behavior enabled | N/A |
| Require HttpOnly attribute | Enabled | Checkbox deselected | N/A |
| Require MFA for all direct UI logins | Enabled | N/A | Not enabled |

## Medium-Risk Security Settings

   
| Setting | Compliant Value | Warning Value | Critical Value |
| --- | --- | --- | --- |
| Administrators Can Log In As Any User | Not enabled | Enabled | N/A |
| Allow passwordless login | Enabled | N/A | Not enabled |
| Enable Content Security Policy protection for email templates | Enabled | N/A | Not enabled |
| Enable Content Sniffing protection | Enabled | N/A | Not enabled |
| Enforce login IP ranges on every request | Enabled | Not | N/A |
| Enforce password history | 3 or more passwords remembered | 1 or 2 passwords remembered | No passwords remembered |
| Force relogin after Login-As-User | Enabled | N/A | Not enabled |
| Let users verify their identity with a built-in authenticator (passkey) | Enabled | N/A | Not enabled |
| Let users verify their identity with a physical security key (passkey) | Enabled | N/A | Not enabled |
| Minimum password length | 8 | 6 or 7 | 5 or less |
| Password complexity requirement | Must mix alpha, numeric, and special characters, or more complex | Must mix alpha and numeric characters | No restriction |
| Terminate all of a user's sessions when an admin resets that user's password | Enabled | N/A | Not enabled |
| Require a minimum 1-day password lifetime | Enabled | Not enabled | N/A |
| User passwords expire in | 90 days or less | 180 days | One year or Never expires |

## Low-Risk Security Settings

   
| Setting | Compliant Value | Warning Value | Critical Value |
| --- | --- | --- | --- |
| Force log out on session timeout | Checkbox selected | Checkbox deselected | N/A |
| Lockout effective period | 30 minutes or greater | Less than 30 minutes | N/A |
| Obscure secret answer for password resets | Checkbox selected | Checkbox deselected | N/A |
| Password question requirement | Can’t contain password | None | N/A |
| Remote Site | No remote sites with the Disable Protocol Security option selected | At least one remote site created with the **Disable Protocol Security** option selected. | N/A |
| Require identity verification during multi-factor authentication (MFA) registration | Checkbox selected | N/A | Not enabled |
| Require identity verification for change of email address | Checkbox selected | N/A | Not enabled |
| Timeout Value | 2 hours or less | 4, 8, or 12 hours | Not enabled |

## Informational Security Settings

Informational Security settings don’t affect your Health Check score, but are valuable to review.

   
| Setting | Compliant Value | Warning Value | Critical Value |
| --- | --- | --- | --- |
| Allow redirections to untrusted external URLs without warning | Not enabled | N/A | Enabled |
| Number of trusted IP ranges | 1 | N/A | N/A |
| Days until certificate expiration | No certificates created, or all certificates have less than 180 days until expiration | Less than 180 days but more than 15 days until expiration of at least one certificate | Less than 15 days until expiration of at least one certificate |
| Key Size | All certificates have a key size of 4096 | At least one certificate has a key size of 3072 or 2048 | N/A |
| Lock sessions to the IP address from which they originated | Enabled | N/A | Not enabled |
| Number of Objects to which Guest User Profiles have Edit Access | 0–4 | 5–9 | 10 or more |
| Number of Objects to which Guest User Profiles have Read Access | 0–4 | 5–9 | 10 or more |
| Percentage of active internal users with System Administrator profile | 5 percent | N/A | N/A |
| Require permission to view record names in lookup fields | Setting is enabled | N/A | Setting is disabled |
| SAML Enabled | Enabled | N/A | Not enabled |

#### See Also

- [Security Health Check](https://help.salesforce.com/s/articleView?id=xcloud.security_health_check.htm&release=264.0.0&type=5 "As an admin, you can use Health Check to identify and fix potential vulnerabilities in your security settings, all from a single page. A summary score shows how your org measures against a security baseline like the Salesforce Baseline Standard. You can upload up to five custom baselines to use instead of the Salesforce Baseline Standard.")