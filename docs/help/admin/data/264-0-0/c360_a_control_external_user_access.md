---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39a3373b5e964186ac925fe3dca46258c1ec5057b2ae68936b24c2ce35fd6b1f
title: Controlling External User Access in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_control_external_user_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_control_external_user_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f500290ee0ac58f14d9b159b00cb31494df56d27f518828846d9ae1422822399
description: Use data governance policies to control what external users can access in your Data 360-powered apps. By defining clear, policy-based access, you make sure that unidentified external users and authenticated external users see only the data intended for them.
products:
  - Data 360
release: "264"
---
# Controlling External User Access in Data 360

Use data governance policies to control what external users can access in your Data 360-powered apps. By defining clear, policy-based access, you make sure that unidentified external users and authenticated external users see only the data intended for them.

### Required Editions

Data 360 supports these user types with different levels of trust and access. Internal users have the highest level of trust, while unidentified external users have the lowest.

- **Unidentified External User:** An unauthenticated user who accesses a Data 360-powered application without signing in. These users don't require Data 360 user permissions. Policies for unidentified external users govern access.
- **Authenticated External User:** An authenticated user, such as a customer or partner, who accesses Salesforce through an external-facing application. These users don't require Data 360 user permissions. Policies for authenticated external users govern access.
- **Internal User:** An authenticated user in your Salesforce organization, such as an employee or contractor. Assigned permissions, data space access, and applicable governance policies govern access to Data 360 data. External-user access policies don't govern internal users.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d18193e57">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18193e57 ">To create data access policies for external users:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18193e57 ">
            <p>Permission set: </p>
            <ul>
              <li>Data Cloud Architect</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

Many apps powered by Data 360 involve external users, such as customers or partners. To prevent accidental exposure of sensitive information, Data 360 includes built-in guardrails that restrict access by default.

Data 360 denies external users access to all data unless you explicitly grant access through classification and policies. Classification determines whether an object is eligible for external access, and policies determine who can access it.

- **Unidentified external users:** Data 360 denies access to all objects unless you classify the object as public by applying the standard `ExternalData.Visibility.Public` tag.
- **Authenticated external users:** Data 360 denies access to all objects unless you classify the object as portal or public by applying the standard `ExternalData.Visibility.Portal` or `ExternalData.Visibility.Public` tags.
- **Internal users:** Data 360 allows access based on internal policies and classifications, without requiring external visibility tags.

Granting access to external users requires classification, policy creation, and for authenticated external users, data space access through permission sets. For more information, see [Data Tagging and Classification in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_using_tagging_and_classification_dg.htm&type=5&language=en_US) and [Create an Object or Field-Level Access Policy in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_ols_fls_policy.htm&type=5&language=en_US).

## Policy Authorization Levels

Policies include an authorization level that defines the user type: Internal, Authenticated External, or Unidentified External. Set this level when you create the policy. This selection adds uneditable default conditions in the policy based on the selected authorization level. You can't change the authorization level after saving the policy.

Policies follow a cascading logic based on the user’s authorization level.

- Allow policies cascade up: If you grant access to an unidentified external user, authenticated external and internal users also receive that access.
- Deny policies cascade down: If you deny access to an internal user, this also applies to authenticated and unidentified external users.

All existing policies automatically apply only to internal users.

## Object Classification and Visibility

Classify the target object before you create an Allow policy to grant access to an external user. Only objects you classify as `Data Categorization.Access Level.Portal` or `Data Categorization.Access Level.Public` are eligible for external access. This process makes sure that you only expose data explicitly marked for external use.

External Visibility Classification   
| Object Access | Preconfigured Tag | Classification |
| --- | --- | --- |
| Unidentified and Authenticated External Users | `ExternalData.Visibility.Public` | `Data Categorization.Access Level.Public`: The most permissive level. |
| Authenticated External Users only | `ExternalData.Visibility.Portal` | `Data Categorization.Access Level.Portal`: Restricted to authenticated external users. |

## Safeguards and Governance Considerations for External Access

Review these considerations before you configure external access.

- **Automatic guardrails:** When you create an object-level Allow policy for external users, the system automatically adds default conditions.
    - In the resource section, a condition requires you to classify the objects as `Data Categorization.Access Level.Portal` or `Data Categorization.Access Level.Public`.
    - In the principal section, a condition requires you to grant access only to the selected authorization level, such as unidentified external users or authenticated external users. This condition prevents a broad Allow policy from accidentally exposing internal data or granting access to unintended user types.
- **Security access controls:** Create object-level security (OLS), field-level security (FLS), or row-level security (RLS) policies for objects shared with authenticated external users to ensure that users can access only the data intended for them.
- **Legacy policy protection:** To maintain security, Data 360 automatically restricts all policies created before the introduction of authorization levels to internal users.
- **Permission set and data space assignment:** Don't assign the Data 360 User permission set or explicit data space assignment to authenticated external users or unidentified external users. The Data 360 User permission set is for internal Salesforce users only. External users gain access to Data 360 data exclusively through DMO/DLO object tagging and explicit data governance Allow policies.

## Unidentified External User Access Through AI Agents

Unidentified external user policies don’t apply when the user interacts with an AI agent running with Agent Service Account (ASA) with internal org-wide default access. Because these agents run queries in the context of an internal integration user, internal user policies apply instead.

To provide secure access in this scenario:

- Use an internal user policy restricted by a custom permission.
- Assign it only to the agent’s integration user.
- Limit access to public objects.

## Digital Agent External User

Starting in Summer ‘26, you can select Digital Agent External User in the Agent Creator. When selected, this maps to an unauthenticated Unidentified External User in Data 360.

To provide secure access:

- Tag public objects with the preconfigured `ExternalData.Visibility.Public` tag.
- Use an Unidentified External User policy restricted by a custom permission.

- **[Troubleshoot External User Access Errors](https://help.salesforce.com/s/articleView?id=data.c360_a_troubleshoot_external_user_access.htm&release=264.0.0&type=5)**  
    Resolve common issues with authenticated external user and unidentified external user access to Data 360.

#### See Also

- [_Salesforce Release Notes_: Control External User Access with Data Governance Policies](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_external_user_access_governance.htm&release=262&type=5&language=en_US)