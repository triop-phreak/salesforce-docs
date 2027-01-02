---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e1295a4f51ccdf9f58b058c6a92fe637f4fb296f1e11ee2b6b85a58ea29f738
title: Guest and Portal Users
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker-apis/enterprise-search/agentforce-coworker-enterprise-search-guest-and-portal-users.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-guest-and-portal-users.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b88beca8cca2fe9105ed107b3f5408dceea8a0d84371fbb9353a96f247882b1
products:
  - Agentforce
---
# Guest and Portal Users

Enterprise Search API behavior depends on the Experience Cloud site user context. REST requests run through the site webruntime proxy on an LWR Experience Cloud site with Agentforce Coworker turned on. Lightning Web Component wire adapters have broader site support for unauthenticated guest users. Supported APIs differ between guest and portal users.

**note:** Usage by guest and portal users is metered against Flex Credits.

## Unauthenticated Guest Users

Unauthenticated guest users visit an Experience Cloud site without logging in.

- REST requests through the site webruntime proxy are supported only on an LWR Experience Cloud site with Agentforce Coworker turned on. Guest REST access isn’t supported in Aura sites.
- Lightning Web Component wire adapters from `lightning/enterpriseSearchApi` are supported for guest users in both Aura and LWR Experience Cloud sites.
- The Results API is partially supported for guest users. It returns only Data Cloud DMO records. CRM objects in the same request return the status `Error` with the message `CRM_UNAVAILABLE` and no records, and the overall query status is `Partial`. To search CRM records as a guest user, use the Suggestions API. See [Search Data Cloud DMOs](#search-data-cloud-dmos) for the DMO setup.

### Prerequisites

1. Create and assign a [guest-safe permission set](#guest-safe-permission-set) to the site’s guest user. On the guest user’s detail page in Setup, use **Permission Set Assignments** > **Edit Assignments**. The guest user uses an Agentforce Coworker permission set license.
2. Give the guest user access to the objects and records that you want to search. The permission set alone doesn’t grant that access. On the guest user profile, grant Read on each object. Add guest user sharing rules, and turn on Secure Guest User Record Access.
3. Create a custom Query Configuration in Setup: **Search Manager** > **Query Configurations** > **Manage Custom Configurations**. Include the objects and fields that you want to search. See [Choose a Query Configuration](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-enterprise-search-get-started.md).
4. Pass that configuration’s name as `configurationName` on Results, Suggestions, and Source Objects requests. The examples below use a custom configuration named `Custom1` that includes Account.
5. To search Data Cloud DMOs, complete the data space and Data Governance setup in [Search Data Cloud DMOs](#search-data-cloud-dmos).

**warning:** On some orgs, the Agentforce Coworker User permission set includes Create, Edit, and Delete on `AiSkill`. Guest users can receive only Read and Create object permissions, so the assignment fails with this error: _You can't assign permission set Agentforce Coworker User which contains a [update, delete] object permission to a guest user._ Use a guest-safe permission set instead.

### Guest-Safe Permission Set

Create a custom permission set with the same search access as Agentforce Coworker User and without Edit or Delete on `AiSkill`.

| Setting         | Value                                                                     |
| --------------- | ------------------------------------------------------------------------- |
| License         | Agentforce Coworker                                                       |
| User permission | Agentic Enterprise Search User (`AISearchUser`), under System Permissions |

Assign the Agentforce Coworker permission set license and this permission set to the site’s guest user.

### Supported APIs

| API            | REST (LWR only)                        | Wire adapter (Aura and LWR)            | Configuration requirement          |
| -------------- | -------------------------------------- | -------------------------------------- | ---------------------------------- |
| Suggestions    | Supported                              | Supported                              | Pass a custom `configurationName`. |
| Sources        | Supported                              | Supported                              | No `configurationName` parameter.  |
| Source Objects | Supported                              | Supported                              | Pass a custom `configurationName`. |
| Results        | Partially supported (DMO records only) | Partially supported (DMO records only) | Pass a custom `configurationName`. |

For guest users, Results returns `200` with DMO records only, through both REST and the `getEnterpriseSearchResults` wire adapter. CRM objects in scope return `CRM_UNAVAILABLE` instead of records, and the query status is `Partial`. A Results request scoped only to CRM objects returns `200` with no results.

Don’t use `GLOBAL_SEARCH_BAR` for guest Results, Suggestions, or Source Objects requests.

### Request Path

Call the APIs through the Experience Cloud site path and the `/webruntime/api/services/data/v68.0/connect/search/enterprise/` prefix:

```text
https://{SITE_DOMAIN}/{SITE_PATH}/webruntime/api/services/data/v68.0/connect/search/enterprise/
```

Replace `{SITE_DOMAIN}`, `{SITE_PATH}`, and the example `Custom1` configuration name with your own values. Guest requests use the `Auth-Request-Type: guest` header instead of an `Authorization` header.

### Suggestions Example

```shell
curl -X POST \
  -H "Content-Type: application/json" \
  -H "Auth-Request-Type: guest" \
  "https://{SITE_DOMAIN}/{SITE_PATH}/webruntime/api/services/data/v68.0/connect/search/enterprise/suggestions" \
  --data '{"query":"acme","configurationName":"Custom1","scope":[{"apiName":"Account","type":"Object"}]}'
```

This response reports success and includes Account metadata, but `suggestions` is empty until the guest user can read matching records.

```json
{
  "metadata": {
    "objects": {
      "Account": {
        "label": "Account",
        "labelPlural": "Accounts",
        "objectApiName": "Account"
      }
    },
    "sources": {
      "__CRM__": {
        "apiName": "__CRM__",
        "label": "Salesforce"
      }
    }
  },
  "queryInfo": {
    "records": {
      "objects": {
        "Account": {
          "displayFields": ["Name", "Phone"],
          "nameField": "Name",
          "sourceApiName": "__CRM__",
          "status": { "code": "Success", "message": "Success" }
        }
      },
      "status": { "code": "Success", "message": "Success" }
    },
    "status": { "code": "Success", "message": "Success" }
  },
  "suggestions": []
}
```

### Results Example

This example assumes `Custom1` includes Account and a DMO named `Coworker_Article__dlm`, and that [Search Data Cloud DMOs](#search-data-cloud-dmos) is complete. `metadata` and the full `results` array are omitted.

```shell
curl -X POST \
  -H "Content-Type: application/json" \
  -H "Auth-Request-Type: guest" \
  "https://{SITE_DOMAIN}/{SITE_PATH}/webruntime/api/services/data/v68.0/connect/search/enterprise/results" \
  --data '{"query":"acme","configurationName":"Custom1"}'
```

```json
{
  "queryInfo": {
    "objects": {
      "Account": {
        "numberOfMatches": 0,
        "sourceApiName": "__CRM__",
        "status": { "code": "Error", "message": "CRM_UNAVAILABLE" }
      },
      "Coworker_Article__dlm": {
        "numberOfMatches": 4,
        "sourceApiName": "CRM_Articles",
        "status": { "code": "Success", "message": "Success" }
      }
    },
    "status": { "code": "Partial", "message": "Partial" }
  },
  "results": [
    {
      "chunks": [],
      "record": {
        "fields": {
          "Title__c": { "displayValue": null, "value": "Acme onboarding guide" }
        },
        "objectApiName": "Coworker_Article__dlm"
      }
    }
  ]
}
```

Only the DMO returns records.

### Sources Example

```shell
curl -X GET \
  -H "Content-Type: application/json" \
  -H "Auth-Request-Type: guest" \
  "https://{SITE_DOMAIN}/{SITE_PATH}/webruntime/api/services/data/v68.0/connect/search/enterprise/sources"
```

```json
{
  "sources": [
    {
      "apiName": "__CRM__",
      "connectionInfo": null,
      "label": "Salesforce"
    }
  ]
}
```

### Source Objects Example

```shell
curl -X GET \
  -H "Content-Type: application/json" \
  -H "Auth-Request-Type: guest" \
  "https://{SITE_DOMAIN}/{SITE_PATH}/webruntime/api/services/data/v68.0/connect/search/enterprise/sources/__CRM__/objects?configurationName=Custom1"
```

```json
{
  "objects": [
    {
      "label": "Account",
      "labelPlural": "Accounts",
      "objectApiName": "Account"
    }
  ]
}
```

## Portal Users

Portal users are authenticated external users who have logged in to the Experience Cloud site, such as self-registered users or Customer Community or Partner Community users. Unlike guest users, portal users have an authenticated session, so all four Enterprise Search APIs are supported. The site session cookie authenticates their requests, so there's no token to obtain.

### Prerequisites

1. Add the portal user’s profile to the site’s members in Experience Builder (**Administration** > **Members**), or add a `NetworkMemberGroup` for the profile.
2. Assign the Agentforce Coworker permission set license and the Agentforce Coworker User (`AISearchUser`) permission set to the portal user.
3. Give the portal user access to the objects and records that you want to search. The permission set alone doesn’t grant that access. Customer Community Login (high-volume) users don’t get sharing rules, so use a sharing set, such as Account `Id` = User `Account`.
4. Create a custom Query Configuration in Setup: **Search Manager** > **Query Configurations** > **Manage Custom Configurations**. Include the objects and fields that you want to search.
5. Pass that configuration’s name as `configurationName` on Results, Suggestions, and Source Objects requests.
6. To search Data Cloud DMOs, complete the data space and Data Governance setup in [Search Data Cloud DMOs](#search-data-cloud-dmos).

### Supported APIs

| API            | REST                                 | Wire adapter | Configuration requirement          |
| -------------- | ------------------------------------ | ------------ | ---------------------------------- |
| Results        | Not supported. Use the wire adapter. | Supported    | Pass a custom `configurationName`. |
| Suggestions    | Not supported. Use the wire adapter. | Supported    | Pass a custom `configurationName`. |
| Sources        | Supported                            | Supported    | No `configurationName` parameter.  |
| Source Objects | Supported                            | Supported    | Pass a custom `configurationName`. |

Like guest users, portal users must pass a custom `configurationName`. Don’t use `GLOBAL_SEARCH_BAR`. It doesn’t resolve to the CRM objects the portal user can read.

- Source Objects for `__CRM__` returns only system objects, such as `Folder`, `Holiday`, `Topic`, and `UserAppMenuItem`.
- Results and Suggestions return no CRM records. Records from a Data Cloud DMO data source are still returned after [Search Data Cloud DMOs](#search-data-cloud-dmos) is complete.

### Request Path

Use the `lightning/enterpriseSearchApi` wire adapters from Lightning Web Components on the site. They run as the logged-in portal user and work for all four APIs. The portal user gets only the records shared with them. See the wire adapter section of each API topic.

```javascript
import { LightningElement, wire } from "lwc";
import { getEnterpriseSearchResults } from "lightning/enterpriseSearchApi";

export default class PortalSearch extends LightningElement {
  @wire(getEnterpriseSearchResults, {
    resultsRequest: { query: "acme", configurationName: "Custom1" },
  })
  results;
}
```

Direct REST calls through the site webruntime proxy are only partly usable. The proxy authenticates the request with the browser’s session cookie. Don’t set an `Authorization` header. Calls without that cookie run as the site’s guest user.

- `GET` resources (Sources and Source Objects) return `200`.
- `POST` resources (Results and Suggestions) return `401` with an empty body.

```javascript
const base =
  "/{SITE_PATH}/webruntime/api/services/data/v68.0/connect/search/enterprise";

await fetch(`${base}/sources/__CRM__/objects?configurationName=Custom1`); // 200

await fetch(`${base}/results`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ query: "acme", configurationName: "Custom1" }),
}); // 401, empty body
```

**important:** Results and Suggestions requests sent with `fetch()` return a `401` error, even with a valid session. Use the wire adapters instead.

## Search Data Cloud DMOs

Guest and portal users can search Data Cloud data model object (DMO) records through a Coworker data source. Data Cloud denies external users by default, so a DMO is returned only when every layer in this table allows it.

| Layer                                              | Guest user                                                                      | Portal user                                      |
| -------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------ |
| Coworker data source and Query Configuration       | Required                                                                        | Required                                         |
| Agentforce Coworker search access                  | Guest-safe permission set                                                       | Agentforce Coworker User                         |
| Data space access                                  | Required                                                                        | Required                                         |
| Data Governance tag on the DMO and its search DMOs | `ExternalData.Visibility.Public`                                                | `ExternalData.Visibility.Public`                 |
| Data Governance allow policy                       | Unidentified External User                                                      | Covered by the Unidentified External User policy |

### Step 1: Make the DMO Searchable

1. Ingest data into the DMO, for example with a data stream.
2. In Agentforce Coworker setup, go to **Manage Agentforce Coworker Data** > **New**, select the DMO, and choose its title and supporting fields. Wait for the data source status to be **Ready**.
3. Add the DMO to the custom Query Configuration that guest and portal users pass as `configurationName`.

The data source creates three search DMOs next to your DMO, named after its search index. Search for `SearchResults_` in **Data Cloud** > **Data Model Objects** to find them. They need the same Data Governance tag as your DMO. See [Step 4: Tag the DMOs](#step-4-tag-the-dmos).

- `SearchResults_{INDEX_ID}_index__dlm`
- `SearchResults_{INDEX_ID}_chunk__dlm`
- `SearchResults_{INDEX_ID}_PR__dlm`

### Step 2: Give the Admin Data Governance Permissions

Assign the Data Cloud Architect permission set to the admin who configures this setup. Without it, the **Policies** menu doesn’t appear in Data Cloud, and **Attach Tags** isn’t available on DMOs.

### Step 3: Give the External User Search and Data Space Access

**Portal users:** Assign the Agentforce Coworker permission set license and the Agentforce Coworker User (`AISearchUser`) permission set. See [Portal Users](#portal-users).

**Guest users:** Assign the guest-safe permission set. See [Guest-Safe Permission Set](#guest-safe-permission-set).

**Data space (both):** Open a permission set assigned to the guest and portal users, go to **Data Cloud Data Space Management**, and add the DMO’s data space, such as `default`. You can use the guest-safe permission set for both users. The data space grant isn’t available through the API or SOQL.

### Step 4: Tag the DMOs

For your DMO and each of its three `SearchResults_{INDEX_ID}_*__dlm` DMOs:

1. Go to **Data Cloud** > **Data Model Objects**, open the DMO, and then open **Manage Tags**.
2. Click **Attach Tags** and attach `ExternalData.Visibility.Public` at the object level (classification **Data Categorization.Access Level.Public**). Field tags aren’t required.
3. Check that the tag status is **Active**.

Data Cloud blocks external users with these rules:

| Authorization level                  | Denied objects                               |
| ------------------------------------ | -------------------------------------------- |
| Unidentified External User (guest)   | Objects that aren’t classified Public        |
| Authenticated External User (portal) | Objects classified neither Public nor Portal |

The Public tag satisfies both rules. Use `ExternalData.Visibility.Public`. The `ExternalData.Visibility.Portal` tag can stay **Inactive** after you attach it, and you can’t approve it, so don’t use it.

**important:** Tag the search DMOs too. Without the Public tag on the `SearchResults_{INDEX_ID}_*__dlm` DMOs, portal users get no DMO records. The DMO reports `Success` with `numberOfMatches: 0` in `queryInfo`. Tag the search DMOs for guest users as well.

### Step 5: Create an Allow Policy

1. Go to **Data 360** > **Govern & Secure** > **Data Governance** > **Policies** > **New** > **Data Access**.
2. Set **Authorization Level** to **Unidentified External User**. An allow policy also applies to every level above the one you select, so this policy covers portal and internal users.
3. Set **Object Source** to Data Cloud and **Scope** to the DMO’s data space.
4. Add a rule that allows access to all objects, with access to all fields and records.
5. Click **Save and Activate**, and wait for the policy status to be **Active**.

If the policy builder says that policies you create for external (guest and portal) users aren’t enforced yet, the `PrincipalAuthLevelCedar` org permission is off, and external users can’t get DMO access.

### Results by User Type

After you complete all five steps, with a custom configuration that includes Account, Contact, and a DMO:

| API                              | Guest user                                           | Portal user                                        |
| -------------------------------- | ---------------------------------------------------- | -------------------------------------------------- |
| Sources                          | `__CRM__` and the DMO data source                    | `__CRM__` and the DMO data source                  |
| Source Objects (DMO data source) | The DMO                                              | The DMO                                            |
| Results                          | DMO records only. Account returns `CRM_UNAVAILABLE`. | DMO records and the user’s own Account and Contact |
| Suggestions                      | DMO records and Accounts shared with guests          | DMO records and the user’s own Account and Contact |

### Troubleshooting

**A DMO returns `Success` with `numberOfMatches: 0` for an external user, but returns records for an admin.** The user can’t access the search DMOs. Check the Public tag on each search DMO (Step 4), the data space (Step 3), and the allow policy (Step 5). The API reports this failure as `Success` with no matches, not as an error.

**Guest Results returns `CRM_UNAVAILABLE` for CRM objects.** This is expected. CRM search isn’t available to guest users through Results. Use the Suggestions API for CRM records.
