---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 479ddb9b7e8110aa23d963bcce62a8c114d2b7270e63e680f2e16e74643b08bb
title: Blocked API Endpoints for Third-Party Agents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_blocked_endpoints.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_blocked_endpoints.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14e1c4454ae7b18ff2f28815ddd9154ebf05b9cab0076e4471f184347ff2a071
description: Learn which Salesforce API endpoints reject requests from registered third-party agents, what the agent receives in response, and which API requests aren't affected.
products:
  - Salesforce Platform
release: "264"
---
# Blocked API Endpoints for Third-Party Agents

Learn which Salesforce API endpoints reject requests from registered third-party agents, what the agent receives in response, and which API requests aren't affected.

## How Blocking Works

Some Salesforce API endpoints don't accept requests from agents. Salesforce rejects these requests from registered agents. Requests that don't carry an agent identity, such as requests from custom apps, system integrations, and agents that aren't registered in the Headless Toolkit App, aren't identified as agent requests, so these rules don't apply to them. Non-agentic API requests, such as requests from custom apps and system integrations, aren't affected. Each endpoint or operation has one of these designations.

- **Blocked:** The endpoint rejects requests from agents.
- **Allowed:** The endpoint accepts requests from agents.

## What an Agent Receives

When an endpoint rejects a request, the response includes a message and a reason code. For general error handling, see [Status Codes and Error Responses](https://developer.salesforce.com/docs/platform/api-rest/guide/errorcodes.html).

  
| API | Response | Error Code |
| --- | --- | --- |
| REST API | HTTP 403 | `FORBIDDEN_EXCEPTION` |
| SOAP API | SOAP fault | `FUNCTIONALITY_NOT_ENABLED` |
| Bulk API 1.0 | HTTP 400 or 401 | `InvalidSessionId` |
| Bulk API 2.0 | HTTP 403 | `FORBIDDEN_EXCEPTION` |

## REST API

The table lists the REST API endpoints and whether agents can access them.

 
| Endpoint | Agent Access |
| --- | --- |
| `POST /composite` | Blocked |
| `/composite/batch` | Blocked |
| `/composite/graph` | Blocked |
| `/composite/mass` | Blocked |
| `/composite/massasync/**`, including job status | Blocked |
| `GET /sobjects/{type}/deleted/...` | Blocked |
| `GET /sobjects/{type}/updated/...` | Blocked |
| `POST /sobjects/User/{id}/password` (set password) | Blocked |
| `DELETE /sobjects/User/{id}/password` (reset password) | Blocked |
| `GET /composite` (lists links only) | Allowed |
| `/composite/sobjects` | Allowed |
| `/composite/tree/{type}` | Allowed |
| `GET /sobjects/User/{id}/password` (reads password status only) | Allowed |
| Every other REST resource, such as sObject CRUD, query, describe, and limits | Allowed |

## Tooling REST API

The table lists the Tooling REST API endpoints and whether agents can access them.

 
| Endpoint | Agent Access |
| --- | --- |
| `/tooling/composite/**`, except `/tooling/composite/sobjects` | Blocked |
| `/tooling/jobs/**` | Blocked |
| `/tooling/executeAnonymous` | Blocked |
| `/tooling/runTestsAsynchronous` | Blocked |
| `/tooling/runTestsSynchronous` | Blocked |
| `/tooling/composite/sobjects` | Allowed |
| Tooling sObjects | Allowed |

## SOAP API

These operations apply to the Partner, Enterprise, and Tooling SOAP APIs.

 
| Operation | Agent Access |
| --- | --- |
| `getUpdated` | Blocked |
| `getDeleted` | Blocked |
| `setPassword` | Blocked |
| `resetPassword` (Partner and Enterprise) | Blocked |
| `executeAnonymous` (Apex and Tooling) | Blocked |
| `runTests` (Apex and Tooling) | Blocked |
| `runTestsAsynchronous` (Tooling) | Blocked |
| Every other operation, such as `query`, `getUserInfo`, `create`, `update`, and `describe*` | Allowed |

## Apex SOAP API

The table lists the Apex SOAP API operations and whether agents can access them.

 
| Operation | Agent Access |
| --- | --- |
| `compileAndTest` | Blocked |
| `compileClasses` | Blocked |
| `compileTriggers` | Blocked |
| `wsdlToApex` | Blocked |

## Metadata API

The table lists the Metadata API operations and whether agents can access them.

 
| Operation | Agent Access |
| --- | --- |
| `deploy` that saves changes (`checkOnly=false`) | Blocked |
| `deployRecentValidation` | Blocked |
| `POST /metadata/deployRequest` that saves changes (`checkOnly=false`) | Blocked |
| `POST /metadata/deployRequest` with `validatedDeployRequestId` (quick deploy) | Blocked |
| `deploy` with `checkOnly=true` (validate only) | Allowed |
| `POST /metadata/deployRequest` with `checkOnly=true` (validate only) | Allowed |
| `checkDeployStatus` and `GET /metadata/deployRequest/{id}` (deploy status) | Allowed |
| `retrieve` and other Metadata API reads | Allowed |

## Bulk API

The table lists the Bulk API endpoints and whether agents can access them.

  
| API | Endpoint | Agent Access |
| --- | --- | --- |
| Bulk API 2.0 | `/jobs/**`, including ingest and query | Blocked |
| Bulk API 1.0 | `/services/async/**` | Not Supported |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_note.png)

Note Bulk API 1.0 doesn't accept JSON Web Tokens (JWTs), so agent requests fail with `InvalidSessionId`.

## What to Do If a Third-Party Agent Is Blocked

- Check the message and reason code in the response.
- Use an allowed endpoint or a tool from a Salesforce Model Context Protocol (MCP) server instead.
- See [Troubleshoot the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_troubleshooting.htm&release=264.0.0&type=5 "Fix common problems with registering a third-party agent, limiting its access, and monitoring its activity in the Headless Toolkit App.") for other errors.